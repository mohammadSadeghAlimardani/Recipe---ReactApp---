import "./RecipeCard.css";
import clock_img from "../../assets/icons/clock.png";
import star_img from "../../assets/icons/star.png";
import fire_img from "../../assets/icons/fire.png";
import { NavLink } from "react-router-dom";

const RecipeCard = (props) => {
    const { id, image, recipeName, rating, time, nutritions } = props;
    const calories = nutritions[0][1];

    return (
        <article className="recipe-card">
            <img src={image} alt={recipeName} />
            <h3>{recipeName}</h3>
            <ul>
                <li>
                    <img src={clock_img} alt="clock" />
                    <h5>{time}</h5>
                </li>
                <li>
                    <img src={star_img} alt="star" />
                    <h5>{rating}</h5>
                </li>
                <li>
                    <img src={fire_img} alt="fire" />
                    <h5>{calories} Kcal</h5>
                </li>
            </ul>
            <NavLink to={`/recipe/${id}`} className="btn btn-orange">
                view recipe
            </NavLink>
        </article>
    );
};

export default RecipeCard;
