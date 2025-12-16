const Alert = ({ errorStatusCode, errorMessage }) => {
    return (
        <div className="alert alert-danger">
            <div className="alert-icon">&#10799;</div>
            <p>
                {errorStatusCode === 404
                    ? "No Recipes Found"
                    : { errorMessage }}
            </p>
        </div>
    );
};

export default Alert;
