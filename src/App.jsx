import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./App.css";
import ShareLayout from "./pages/ShareLayout/ShareLayout";
import Home from "./pages/Home/Home";
import Error from "./pages/Error/Error";
import Profile from "./pages/Profile/Profile";
import About from "./pages/About/About";
import Signup, { action as signupAction } from "./pages/Signup & Login/Signup";
import Login, { action as loginAction } from "./pages/Signup & Login/Login";
import Recipe, { loader as recipeLoader } from "./pages/Recipe/Recipe";
import { ToastContainer } from "react-toastify";
import { createContext, useState } from "react";

const router = createBrowserRouter([
    {
        path: "/",
        element: <ShareLayout />,
        errorElement: <Error />,
        children: [
            {
                index: true,
                element: <Home />,
            },
            {
                path: "/profile",
                element: <Profile />,
            },
            {
                path: "/about",
                element: <About />,
            },
            {
                path: "/recipe/:id",
                element: <Recipe />,
                loader: recipeLoader,
            },
        ],
    },
    {
        path: "/signup",
        action: signupAction,
        element: <Signup />,
    },
    {
        path: "/login",
        action: loginAction,
        element: <Login />,
    },
]);

export const AppContext = createContext();

const App = () => {
    const [user, setUser] = useState(
        JSON.parse(localStorage.getItem("user")) || null
    );
    const [followers, setFollowers] = useState([]);
    const [savedRecipes, setSavedRecipes] = useState([]);

    const saveToLocalStorage = (key, value) => {
        localStorage.setItem(key, JSON.stringify(value));
    };

    //this function is only for heart icon
    const toggleFollowChef = ({
        setIsFollowed,
        isFollowed,
        chef,
        navigate,
    }) => {
        const chefName = chef.chefName;
        if (user) {
            if (isFollowed) {
                const newFollowers = followers.filter(
                    (chef) => chef.chefName != chefName
                );
                setFollowers(newFollowers);
                saveToLocalStorage("followers", newFollowers);
            } else {
                const newFollowers = [...followers, chef];
                setFollowers(newFollowers);
                saveToLocalStorage("followers", newFollowers);
            }
            setIsFollowed(!isFollowed);
        } else {
            return navigate("/signup");
        }
    };

    //this function will work only in profile
    const followChef = ({ chef, navigate }) => {
        if (user) {
            const newFollowers = [...followers, chef];
            setFollowers(newFollowers);
            saveToLocalStorage("followers", newFollowers);
        } else {
            return navigate("/signup");
        }
    };

    //this function will work only in profile
    const unfollowChef = ({ chef, navigate }) => {
        const chefName = chef.chefName;
        if (user) {
            const newFollowers = followers.filter(
                (chef) => chef.chefName != chefName
            );
            setFollowers(newFollowers);
            saveToLocalStorage("followers", newFollowers);
        } else {
            return navigate("/signup");
        }
    };

    const toggleSaveRecipe = ({
        setIsSavedRecipe,
        isSavedRecipe,
        navigate,
        recipe,
    }) => {
        if (user) {
            if (isSavedRecipe) {
                const newSavedRecipes = savedRecipes.filter(
                    (savedRecipe) => savedRecipe.id != recipe.id
                );
                setSavedRecipes(newSavedRecipes);
                saveToLocalStorage("savedRecipes", newSavedRecipes);
            } else {
                const newSavedRecipes = [...savedRecipes, recipe];
                setSavedRecipes(newSavedRecipes);
                saveToLocalStorage("savedRecipes", newSavedRecipes);
            }
            setIsSavedRecipe(!isSavedRecipe);
        } else {
            return navigate("/signup");
        }
    };

    return (
        <main>
            <AppContext.Provider
                value={{
                    user,
                    setUser,
                    followers,
                    setFollowers,
                    savedRecipes,
                    setSavedRecipes,
                    toggleFollowChef,
                    followChef,
                    unfollowChef,
                    toggleSaveRecipe,
                }}
            >
                <ToastContainer position="top-center" />
                <RouterProvider router={router} />
            </AppContext.Provider>
        </main>
    );
};

export default App;
