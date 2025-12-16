import { questions } from "../../data";
import "./FAQs.css";
import SingleQuestion from "./SingleQuestion";
import SectionTitle from "../SectionTitle/SectionTitle";

const FAQs = () => {
    return (
        <div className="FAQs">
            <div className="section-center FAQs-center">
                <SectionTitle title="FAQs" />
                {questions.map((question, index) => {
                    return (
                        <SingleQuestion
                            key={question.id}
                            {...question}
                            sizeOfQuestions={questions.length}
                            index={index}
                        />
                    );
                })}
            </div>
        </div>
    );
};

export default FAQs;
