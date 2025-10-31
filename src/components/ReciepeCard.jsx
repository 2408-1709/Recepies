import React from 'react';


export default function RecipeCard({ meal, onSelect }) {
return (
<article
key={meal.idMeal}
className="card"
onClick={() => onSelect(meal)}
tabIndex={0}
onKeyDown={(e) => { if (e.key === 'Enter') onSelect(meal); }}
role="button"
aria-pressed="false"
>
<img src={meal.strMealThumb} alt={meal.strMeal} className="thumb" />
<div className="card-body">
<h3 className="meal-title">{meal.strMeal}</h3>
</div>
</article>
);
}