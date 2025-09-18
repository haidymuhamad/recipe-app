import '../App.css';

export default function Card({ title, category, image, time, ingredients, instructions, onView }) {
  return (
    <div className="recipeCard">
      <h2 className="recipeTitle">{title}</h2>
      <p className="recipeCategory">{category}</p>
       <p className="recipeTime"> {time}</p>
      <img className="recipeImage" src={image} alt={title} />
    
      <button className="recipeButton" onClick={() => onView(title, ingredients)}>
        View Details
      </button>
    </div>
  );
}
