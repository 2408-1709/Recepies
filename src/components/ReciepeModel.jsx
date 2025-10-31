import React from 'react';


export default function RecipeModal({ meal, onClose }) {
if (!meal) return null;


const getIngredients = (meal) => {
const list = [];
for (let i = 1; i <= 20; i++) {
const ingredient = meal[`strIngredient${i}`];
const measure = meal[`strMeasure${i}`];
if (ingredient && ingredient.trim()) {
list.push(`${measure ? measure.trim() + ' ' : ''}${ingredient.trim()}`);
}
}
return list;
};


return (
<div className="modal" role="dialog" aria-modal="true">
<div className="modal-content">
<button className="modal-close" onClick={onClose} aria-label="Close details">✕</button>
<div className="modal-grid">
<div className="modal-left">
<img src={meal.strMealThumb} alt={meal.strMeal} className="detail-thumb" />
<h2>{meal.strMeal}</h2>
<p className="meta"><strong>Category:</strong> {meal.strCategory} • <strong>Area:</strong> {meal.strArea}</p>
{meal.strTags && <p className="tags">Tags: {meal.strTags.split(',').join(', ')}</p>}
{meal.strYoutube && (
<p><a href={meal.strYoutube} target="_blank" rel="noreferrer" className="link">Watch on YouTube</a></p>
)}
</div>
<div className="modal-right">
<h3>Ingredients</h3>
<ul className="ingredients">
{getIngredients(meal).map((ing, idx) => <li key={idx}>{ing}</li>)}
</ul>
<h3>Instructions</h3>
<p className="instructions">{meal.strInstructions}</p>
{meal.strSource && (
<p><a href={meal.strSource} target="_blank" rel="noreferrer" className="link">Original source</a></p>
)}
</div>
</div>
</div>
</div>
);
}