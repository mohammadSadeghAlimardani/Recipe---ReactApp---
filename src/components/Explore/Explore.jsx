import "./Explore.css";
import { IoSearch } from "react-icons/io5";
import SectionTitle from "../SectionTitle/SectionTitle";

const Explore = (props) => {
    const { setSearchValue } = props;

    const handleSearchForm = (event) => {
        event.preventDefault();
        const formData = new FormData(event.target);
        const inputValue = formData.get("searchValue");
        setSearchValue(inputValue);
    };

    return (
        <div className="explore">
            <div className="section-center explore-center">
                <SectionTitle
                    title="explore"
                    subTitle="what would you like to eat?"
                />
                <form onSubmit={handleSearchForm}>
                    <input
                        type="text"
                        name="searchValue"
                        placeholder="Search anything here"
                    />
                    <button className="btn btn-cream">
                        <IoSearch />
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Explore;
