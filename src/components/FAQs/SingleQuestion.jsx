import { useState } from "react";
import "./SingleQuestion.css";
import { FaChevronUp } from "react-icons/fa6";

const SingleQuestion = (props) => {
    const { questionText, answerText, sizeOfQuestions, index } = props;

    const [showAnswerText, setShowAnswerText] = useState(false);

    return (
        <article className="single-question">
            <header>
                <h4>{questionText}</h4>
                <button
                    className={showAnswerText ? "rotated" : ""}
                    onClick={(event) => setShowAnswerText(!showAnswerText)}
                >
                    <FaChevronUp />
                </button>
            </header>
            <p className={showAnswerText ? "show-answer" : ""}>{answerText}</p>
            {index !== sizeOfQuestions - 1 ? (
                <div className="separate-border"></div>
            ) : (
                ""
            )}
        </article>
    );
};

export default SingleQuestion;
