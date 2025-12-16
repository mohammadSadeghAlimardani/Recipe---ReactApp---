import axios from "axios";
import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import Hero from "../../components/Hero/Hero";
import Explore from "../../components/Explore/Explore";
import RecipesContainer from "../../components/RecipesContainer/RecipesContainer";
import Loading from "../../components/Loading/Loading";
import Alert from "../../components/Alert/Alert";
import Footer from "../../components/Footer/Footer";
import TrendRecipe from "../../components/TrendRecipe/TrendRecipe";
import FAQs from "../../components/FAQs/FAQs";

const getRecipesURL = "https://6927530726e7e41498fddf69.mockapi.io/recipes";

const Home = () => {
    const [searchValue, setSearchValue] = useState("");
    const [recipes, setRecipes] = useState([]);

    const [trendRecipe, setTrendRecipe] = useState({});
    const [latestRecipes, setLatestRecipes] = useState([]);
    const [pouplarRecipes, setPopularRecipes] = useState([]);

    const { data: dataOfTrendRecipe } = useQuery({
        queryKey: ["trend"],
        queryFn: async () => {
            const response = await axios.get(`${getRecipesURL}`);
            return response.data;
        },
    });

    useEffect(() => {
        if (dataOfTrendRecipe) {
            setTrendRecipe(
                dataOfTrendRecipe.find((recipe) => recipe.isTrend === true)
            );
        }
    }, [dataOfTrendRecipe]);

    const { isLoading, data, isError, error } = useQuery({
        queryKey: [searchValue, "all"],
        queryFn: async () => {
            const response = await axios.get(
                `${getRecipesURL}/?recipeName=${searchValue}`
            );
            return response.data;
        },
    });

    useEffect(() => {
        if (data) {
            const latestRecipes = data.filter(
                (recipe) => recipe.isLatest === true
            );
            const popularRecipes = data.filter(
                (recipe) => recipe.rating >= 4.9
            );

            setLatestRecipes(latestRecipes);
            setPopularRecipes(popularRecipes);
            setRecipes(data);
        }
    }, [data]);

    if (isLoading) {
        return (
            <>
                <Hero />
                <TrendRecipe trendRecipe={trendRecipe} />
                <Explore
                    searchValue={searchValue}
                    setSearchValue={setSearchValue}
                />
                <Loading />
                <FAQs />
                <Footer />
            </>
        );
    }

    if (isError) {
        return (
            <>
                <Hero />
                <TrendRecipe trendRecipe={trendRecipe} />
                <Explore
                    searchValue={searchValue}
                    setSearchValue={setSearchValue}
                />
                <Alert
                    errorStatusCode={error.status}
                    errorMessage={error.message}
                />
                <FAQs />
                <Footer />
            </>
        );
    }

    if (searchValue.length > 0) {
        return (
            <>
                <Hero />
                <TrendRecipe trendRecipe={trendRecipe} />
                <Explore setSearchValue={setSearchValue} />
                <RecipesContainer recipes={recipes} />
                <FAQs />
                <Footer />
            </>
        );
    }

    return (
        <>
            <Hero />
            <TrendRecipe trendRecipe={trendRecipe} />
            <Explore setSearchValue={setSearchValue} />
            <RecipesContainer title="popular" recipes={pouplarRecipes} />
            <RecipesContainer title="latest" recipes={latestRecipes} />
            <FAQs />
            <Footer />
        </>
    );
};

export default Home;
