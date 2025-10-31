import React, { useEffect, useState, useRef } from 'react';
import SearchBar from '../components/SearchBar';
import RecipeCard from '../components/ReciepeCard';
import RecipeModal from '../components/ReciepeModel';
import AddRecipeForm from '../components/AddRecipeForm';

const LOCAL_KEY = 'rf_local_recipes_v1';

export default function Home() {
  const [query, setQuery] = useState('chicken');
  const [meals, setMeals] = useState([]);
  const [localMeals, setLocalMeals] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [selectedMeal, setSelectedMeal] = useState(null);
  const inputRef = useRef(null);

  // Load saved recipes from localStorage
  useEffect(() => {
    const raw = localStorage.getItem(LOCAL_KEY);
    if (raw) {
      try {
        setLocalMeals(JSON.parse(raw));
      } catch {
        setLocalMeals([]);
      }
    }
  }, []);

  // Save to localStorage
  function saveLocalMeals(list) {
    setLocalMeals(list);
    localStorage.setItem(LOCAL_KEY, JSON.stringify(list));
  }

  // Add local recipe
  function handleAddLocal(recipe) {
    const updated = [recipe, ...localMeals];
    saveLocalMeals(updated);
  }

  // Delete local recipe
  function handleDeleteLocal(id) {
    const updated = localMeals.filter((m) => m.idMeal !== id);
    saveLocalMeals(updated);
  }

  // Fetch recipes by ingredient from MealDB API
  async function fetchMealsByIngredient(ingredient) {
    if (!ingredient) return setMeals([]);
    setLoading(true);
    setError('');
    try {
      const res = await fetch(
        `https://www.themealdb.com/api/json/v1/1/filter.php?i=${encodeURIComponent(
          ingredient
        )}`
      );
      const data = await res.json();
      setMeals(data.meals || []);
    } catch {
      setError('Failed to fetch recipes. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  // Fetch full recipe details by ID
  async function fetchMealDetails(id) {
    if (id && id.toString().startsWith('local-')) {
      const local = localMeals.find((m) => m.idMeal === id);
      setSelectedMeal(local || null);
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(
        `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
      );
      const data = await res.json();
      setSelectedMeal((data.meals && data.meals[0]) || null);
    } catch {
      setError('Failed to fetch recipe details.');
    } finally {
      setLoading(false);
    }
  }

  // Initial load
  useEffect(() => {
    fetchMealsByIngredient(query);
    if (inputRef.current) inputRef.current.focus();
  }, []);

  // Refetch on query change (debounce)
  useEffect(() => {
    const t = setTimeout(() => fetchMealsByIngredient(query), 600);
    return () => clearTimeout(t);
  }, [query]);

  // Combine local + API recipes
  const mergedMeals = [...localMeals, ...meals];

  return (
    <main className="container">
      {/* Search Bar */}
      <SearchBar
        query={query}
        setQuery={setQuery}
        onSubmit={(e) => {
          e.preventDefault();
          fetchMealsByIngredient(query);
        }}
        inputRef={inputRef}
      />

      {/* Add Recipe Form */}
      <AddRecipeForm onAdd={handleAddLocal} />

      {/* Status Messages */}
      {loading && <div className="info">Loading recipes...</div>}
      {error && <div className="error">{error}</div>}
      {!loading && mergedMeals.length === 0 && (
        <div className="info">No recipes found.</div>
      )}

      {/* Recipe Grid */}
      <section className="grid">
        {mergedMeals.map((meal) => (
          <div key={meal.idMeal} style={{ position: 'relative' }}>
            <RecipeCard
              meal={meal}
              onSelect={(m) => fetchMealDetails(m.idMeal)}
            />
            {meal.isLocal && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleDeleteLocal(meal.idMeal);
                }}
                title="Delete recipe"
                style={{
                  position: 'absolute',
                  right: 8,
                  top: 8,
                  background: 'rgba(0,0,0,0.6)',
                  color: '#fff',
                  border: 'none',
                  borderRadius: '6px',
                  padding: '4px 6px',
                  cursor: 'pointer',
                  fontSize: '0.8rem',
                }}
              >
                ✕
              </button>
            )}
          </div>
        ))}
      </section>

      {/* Recipe Details Modal */}
      {selectedMeal && (
        <RecipeModal meal={selectedMeal} onClose={() => setSelectedMeal(null)} />
      )}
    </main>
  );
}
