import React, { useState } from 'react';

export default function AddRecipeForm({ onAdd }) {
  const [name, setName] = useState('');
  const [thumb, setThumb] = useState('');
  const [ingredientsText, setIngredientsText] = useState('');
  const [instructions, setInstructions] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim()) return;

    // Split ingredients by new line
    const ingredients = ingredientsText
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);

    const newRecipe = {
      idMeal: 'local-' + Date.now(),
      strMeal: name.trim(),
      strMealThumb:
        thumb || 'https://via.placeholder.com/400x300?text=No+Image',
      strInstructions: instructions.trim() || 'No instructions provided.',
      isLocal: true,
      _ingredients: ingredients,
    };

    onAdd(newRecipe);

    // Reset form
    setName('');
    setThumb('');
    setIngredientsText('');
    setInstructions('');
  }

  return (
    <form
      className="add-form"
      onSubmit={handleSubmit}
      style={{ marginTop: '1rem', marginBottom: '1rem' }}
    >
      <h3 style={{ marginBottom: '0.5rem' }}>Add Your Recipe</h3>

      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
        <input
          className="searchinput"
          placeholder="Recipe name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          className="searchinput"
          placeholder="Image URL (optional)"
          value={thumb}
          onChange={(e) => setThumb(e.target.value)}
        />
      </div>

      <textarea
        className="searchinput"
        placeholder="Ingredients (one per line)"
        value={ingredientsText}
        onChange={(e) => setIngredientsText(e.target.value)}
        style={{ height: '80px', marginTop: '0.5rem' }}
      />

      <textarea
        className="searchinput"
        placeholder="Instructions"
        value={instructions}
        onChange={(e) => setInstructions(e.target.value)}
        style={{ height: '120px', marginTop: '0.5rem' }}
      />

      <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem' }}>
        <button className="btn" type="submit">
          Add Recipe
        </button>
      </div>
    </form>
  );
}
