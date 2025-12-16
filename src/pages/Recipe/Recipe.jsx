import "./Recipe.css";
import axios from "axios";
import { FaRegHeart } from "react-icons/fa";
import { FaHeart } from "react-icons/fa";
import { BsBookmarkPlus } from "react-icons/bs";
import { BsBookmarkPlusFill } from "react-icons/bs";
import { useLoaderData, useNavigate } from "react-router-dom";
import { useContext, useEffect, useState } from "react";
import { nanoid } from "nanoid";
import { AppContext } from "../../App";

const getSingleRecipeURL =
    "https://6927530726e7e41498fddf69.mockapi.io/recipes/?id=";

export const loader = async ({ params }) => {
    try {
        const response = await axios.get(`${getSingleRecipeURL}${params.id}`);
        return response.data[0];
    } catch (error) {
        console.log(error);
        return error;
    }
};

const Recipe = () => {
    const navigate = useNavigate();

    const { toggleFollowChef, followers, savedRecipes, toggleSaveRecipe } =
        useContext(AppContext);

    const recipe = useLoaderData();
    const {
        nutritions,
        image,
        ingredients,
        instructions,
        recipeName,
        chef,
        price,
        id,
    } = recipe;
    const { chefImage, chefName } = chef;

    const [isFollowed, setIsFollowed] = useState(false);
    const [isSavedRecipe, setIsSavedRecipe] = useState(false);

    useEffect(() => {
        setIsFollowed(
            followers.find((chef) => chef.chefName === chefName) === undefined
                ? false
                : true
        );
        setIsSavedRecipe(
            savedRecipes.find((savedRecipe) => savedRecipe.id === id) ===
                undefined
                ? false
                : true
        );
    }, []);

    return (
        <div className="recipe">
            <div className="section-center recipe-center">
                <h1>{recipeName}</h1>

                <button
                    className="bookmark"
                    onClick={(event) =>
                        toggleSaveRecipe({
                            setIsSavedRecipe,
                            isSavedRecipe,
                            navigate,
                            recipe,
                        })
                    }
                >
                    {isSavedRecipe ? (
                        <BsBookmarkPlusFill />
                    ) : (
                        <BsBookmarkPlus />
                    )}
                </button>

                <header>
                    <section className="nutritions">
                        <h3>nutritions</h3>
                        {nutritions.map((nutrition) => {
                            return (
                                <div key={nanoid()}>
                                    <span>{nutrition[1]}</span>
                                    <div>
                                        <h4>{nutrition[0]}</h4>
                                        <h5>{nutrition[2]}</h5>
                                    </div>
                                </div>
                            );
                        })}
                    </section>
                    <img src={image} alt={recipeName} />
                </header>

                <section className="chef">
                    <h3>chef</h3>
                    <img src={chefImage} alt={chefName} />
                    <h4>{chefName}</h4>
                </section>

                <button
                    onClick={(event) =>
                        toggleFollowChef({
                            setIsFollowed,
                            isFollowed,
                            chef,
                            navigate,
                        })
                    }
                    className="toggle-follow-chef"
                >
                    {isFollowed ? (
                        <FaHeart style={{ color: "red" }} />
                    ) : (
                        <FaRegHeart />
                    )}
                </button>

                {price === "free" ? (
                    <>
                        <section className="ingredients">
                            <h3>ingredients</h3>
                            <ul>
                                {ingredients.map((ingredient) => {
                                    return <li key={nanoid()}>{ingredient}</li>;
                                })}
                            </ul>
                        </section>
                        <section className="instructions">
                            <h3>instructions</h3>
                            <ul>
                                {instructions.map((instruction, index) => {
                                    return (
                                        <li key={nanoid()}>
                                            <h4>step {index + 1}</h4>
                                            <p>{instruction}</p>
                                        </li>
                                    );
                                })}
                            </ul>
                        </section>
                    </>
                ) : (
                    <p>This content is private, you can buy it for {price}$</p>
                )}
            </div>
        </div>
    );
};

export default Recipe;
