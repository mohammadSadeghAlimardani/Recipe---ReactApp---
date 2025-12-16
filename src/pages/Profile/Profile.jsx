import { useContext } from "react";
import "./Profile.css";
import { AppContext } from "../../App";
import { NavLink, useNavigate } from "react-router-dom";
import { nanoid } from "nanoid";

const Profile = () => {
    const navigate = useNavigate();

    const { followers, unfollowChef, savedRecipes, user } =
        useContext(AppContext);

    return (
        <div className="profile">
            <div className="section-center profile-center">
                <section className="user-details">
                    <h3>user details</h3>
                    <div className="column column-2">
                        <article>
                            <label>email</label>
                            <input
                                type="text"
                                disabled
                                value={`${user?.email}`}
                            />
                        </article>
                        <article>
                            <label>password</label>
                            <input type="text" disabled value="" />
                        </article>
                    </div>
                </section>
                <section className="followers">
                    <h3>followers</h3>
                    <div>
                        {JSON.parse(localStorage.getItem("followers")) === null
                            ? ""
                            : JSON.parse(localStorage.getItem("followers")).map(
                                  (chef) => {
                                      const { chefImage, chefName } = chef;
                                      return (
                                          <article key={nanoid()}>
                                              <span>
                                                  <img
                                                      src={chefImage}
                                                      alt={chefName}
                                                  />
                                                  <h4>{chefName}</h4>
                                              </span>
                                              <button
                                                  onClick={(event) =>
                                                      unfollowChef({
                                                          chef,
                                                          navigate,
                                                      })
                                                  }
                                                  className="btn btn-success"
                                              >
                                                  unfollow
                                              </button>
                                          </article>
                                      );
                                  }
                              )}
                    </div>
                </section>
                <section className="saved-recipes">
                    <h3>saved recipes</h3>
                    <div>
                        {JSON.parse(localStorage.getItem("savedRecipes")) ===
                        null
                            ? ""
                            : JSON.parse(
                                  localStorage.getItem("savedRecipes")
                              ).map((savedRecipe) => {
                                  const {
                                      recipeName,
                                      image,
                                      id,
                                      time,
                                      rating,
                                      category,
                                  } = savedRecipe;
                                  return (
                                      <NavLink
                                          key={nanoid()}
                                          to={`/recipe/${id}`}
                                      >
                                          <article>
                                              <img
                                                  src={image}
                                                  alt={recipeName}
                                              />
                                              <div>
                                                  <h4>{category}</h4>
                                                  <h3>{recipeName}</h3>
                                                  <ul>
                                                      <li>{time}</li>
                                                      <li>{rating}</li>
                                                  </ul>
                                              </div>
                                          </article>
                                      </NavLink>
                                  );
                              })}
                    </div>
                </section>
            </div>
        </div>
    );
};

export default Profile;
