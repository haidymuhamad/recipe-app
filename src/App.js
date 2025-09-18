import './App.css';
import{useState} from 'react';
import Header from './Header';
import Card from './components/card';
function App() {
   const [searchTerm, setSearchTerm] = useState("");
  const [filter, setFilter] = useState("All");

const recipes = [
  {
    id: 1,
    title: "Spaghetti Bolognese",
    category: "Italian",
    image: "/images/Spaghetti-Bolognese.webp",
    time: "30 mins",
    ingredients: [
      "200g spaghetti",
      "100g minced beef",
      "1 onion",
      "2 garlic cloves",
      "400g canned tomatoes",
    ],
    instructions: "Cook spaghetti. Fry onion & garlic, add beef, then tomatoes. Mix with spaghetti.",
  },
  {
    id: 2,
    title: "Sushi Roll",
    category: "Japanese",
    image: "/images/19511smoked-salmon-sushi-rollfabeveryday4x3-159a22b4d3ac49fe9a146db94b53c930.jpg",
    time: "45 mins",
    ingredients: [
      "2 cups sushi rice",
      "4 sheets nori",
      "Fresh salmon",
      "Cucumber",
      "Soy sauce",
    ],
    instructions: "Cook rice, spread on nori, add salmon & cucumber, roll tightly, slice, serve with soy sauce.",
  },
  {
    id: 3,
    title: "Tacos",
    category: "Mexican",
    image: "/images/Beef-Tacos.webp",
    time: "20 mins",
    ingredients: [
      "Taco shells",
      "Ground beef or chicken",
      "Lettuce",
      "Cheese",
      "Salsa",
    ],
    instructions: "Cook meat, fill taco shells with meat, lettuce, cheese, and salsa. Serve immediately.",
  },
  {
  id: 4,
  title: "Chicken Curry",
  category: "Indian",
  image: "/images/chicken-curry-recipe.jpg",
  time: "40 mins",
  ingredients: ["Chicken", "Onion", "Garlic", "Curry powder", "Coconut milk"],
  instructions: "Fry onion & garlic, add chicken and curry powder, then pour in coconut milk. Simmer until cooked."
},
{
  id: 5,
  title: "Caesar Salad",
  category: "Salad",
  image: "/images/Homemade-Caesar-Salad-Dressing-1200x1401.webp",
  time: "15 mins",
  ingredients: ["Romaine lettuce", "Croutons", "Parmesan cheese", "Caesar dressing", "Chicken (optional)"],
  instructions: "Toss lettuce with dressing, top with croutons, parmesan, and grilled chicken if desired."
},
{
  id: 6,
  title: "Pancakes",
  category: "Breakfast",
  image: "/images/Pancake-Recipe-1.jpg",
  time: "20 mins",
  ingredients: ["Flour", "Milk", "Eggs", "Sugar", "Butter"],
  instructions: "Mix ingredients into a batter, cook on a pan until golden brown on both sides. Serve with syrup."
},
{
  id: 7,
  title: "Pizza Margherita",
  category: "Italian",
  image: "/images/images.jpeg",
  time: "25 mins",
  ingredients: ["Pizza dough", "Tomato sauce", "Mozzarella", "Basil leaves", "Olive oil"],
  instructions: "Spread sauce on dough, add mozzarella and basil, drizzle olive oil, bake until cheese melts."
},
{
  id: 8,
  title: "Burger",
  category: "American",
  image: "/images/crispy-comte-cheesburgers-FT-RECIPE0921-6166c6552b7148e8a8561f7765ddf20b.jpg",
  time: "30 mins",
  ingredients: ["Burger buns", "Beef patty", "Cheese", "Lettuce", "Tomato", "Onion"],
  instructions: "Grill beef patty, place inside bun with cheese, lettuce, tomato, and onion. Serve hot."
}

];
const filteredRecipes = recipes.filter((recipe) => {
    const matchesSearch = recipe.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesCategory =
      filter === "All" || recipe.category === filter;
    return matchesSearch && matchesCategory;
  });
  return (
    <div className="App">
      <Header/>
 <input className="input"
        type="text"
        placeholder="Search recipes..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
 <div className="filters">
        {["All", "Breakfast", "Lunch", "Dinner"].map((cat) => (
          <button
            key={cat}
            className={filter === cat ? "active" : "inactive"}
            onClick={() => setFilter(cat)}
          >
            {cat}
          </button>
        ))}
      </div>
        <div className="cardsContainer">
        {filteredRecipes.length > 0 ? (
          filteredRecipes.map((recipe) => (
            <Card
              key={recipe.id}
              title={recipe.title}
              category={recipe.category}
              image={recipe.image}
              time={recipe.time}
              onView={() => alert(
                `${recipe.title}\n\nIngredients:\n${recipe.ingredients.join(", ")}\n\nInstructions:\n${recipe.instructions}`
              )}
            />
          ))
        ) : (
          <p className="searchResult">No recipes found.</p>
        )}
      </div>
      <hr style={{display: "block", width: "100vh"}}/>
    <div className="cardsContainer">
    {recipes.map((recipe) => (
    <Card
      key={recipe.id}
      title={recipe.title}
      category={recipe.category}
      image={recipe.image}
      time={recipe.time}
      ingredients={recipe.ingredients}
      instructions={recipe.instructions}
      onView={(title, ingredients) => alert(
        `${recipe.title}\n\nIngredients:\n${recipe.ingredients.join(", ")}\n\nInstructions:\n${recipe.instructions}`
      )}
    />
  ))}
</div>

    </div>
  );
}

export default App;
