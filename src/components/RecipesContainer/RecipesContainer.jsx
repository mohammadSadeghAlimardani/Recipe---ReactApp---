import "./RecipesContainer.css";
import RecipeCard from "../RecipeCard/RecipeCard";
import SectionTitle from "../SectionTitle/SectionTitle";

const RecipesContainer = ({ recipes, title }) => {
    return (
        <div className="recipes-container">
            <div className="section-center recipes-container-center ">
                <SectionTitle title={title} />
                <section className="column column-3">
                    {recipes.map((recipe) => {
                        return <RecipeCard key={recipe.id} {...recipe} />;
                    })}
                </section>
            </div>
        </div>
    );
};

export default RecipesContainer;
