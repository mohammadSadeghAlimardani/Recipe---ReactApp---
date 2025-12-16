import { NavLink } from "react-router-dom";
import "./TrendRecipe.css";

const TrendRecipe = ({ trendRecipe }) => {
    const { chef, description, id, image, recipeName } = trendRecipe;

    return (
        <div className="trend-recipe">
            <div className="section-center trend-recipe-center column column-2">
                <article>
                    <h2>
                        balanced <span>nutrition menu</span> by {chef?.chefName}
                    </h2>
                    <h3>Advocate for Wholesome Eating</h3>
                    <p>{description}</p>
                    <NavLink to={`/recipe/${id}`} className="btn btn-orange">
                        view menu
                    </NavLink>
                </article>
                <img src={image} alt={recipeName} />
            </div>
        </div>
    );
};

export default TrendRecipe;
