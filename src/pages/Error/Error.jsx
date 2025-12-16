import "./Error.css";
import notFound_img from "../../assets/images/404.svg";
import { NavLink, useRouteError } from "react-router-dom";

const Error = () => {
    const error = useRouteError();

    if (error.status === 404) {
        return (
            <div className="error">
                <div className="section-center error-center">
                    <img src={notFound_img} alt="404" />
                    <p>
                        <NavLink to="/">back home</NavLink>
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div className="error">
            <div className="section-center error-center">
                <p>Something Went Wrong</p>
            </div>
        </div>
    );
};

export default Error;
