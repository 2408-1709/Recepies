import React from 'react';


export default function SearchBar({ query, setQuery, onSubmit, inputRef }) {
return (
<form className="searchbar" onSubmit={onSubmit} aria-label="Search recipes">
<input
ref={inputRef}
className="searchinput"
placeholder="Search by ingredient: e.g. chicken, potato, garlic"
value={query}
onChange={(e) => setQuery(e.target.value)}
aria-label="Ingredient"
/>
<button className="btn" type="submit" aria-label="Search">Search</button>
</form>
);
}