import PracticeTest from "@/data/practice-test.json"
import "@/style/question-review.css"
import { Arrow1 } from "icons-by-heynendo";
import QuestionIndicator from "../QuestionIndicator";
import { useState } from "react";
import Radio from "../Radio";
import RadioViewOnly from "../RadioViewOnly";

type QuestionState = {
  answer: string;
  flagged: boolean;
};

type Props = {
    selectedAnswers: Record<number, QuestionState>;
}

export default function QuestionReview({selectedAnswers}: Props){

    const [showDetails, setShowDetails] = useState<Record<number, boolean>>({})

    const toggleDetails = (index: number) => {
        setShowDetails(prev => ({
            ...prev,
            [index]: !prev[index]
        }))
    }

    const questionCards = PracticeTest.map((question, index) =>{
        
        const questionStatus = question.answer == selectedAnswers[index]?.answer ? true : false

        return(
            <div className={`question-review-card ${showDetails[index]}`}>
                <div className="card-header"
                    onClick={() => toggleDetails(index)}
                >
                    <div className="title">
                        <QuestionIndicator 
                            correct = {questionStatus}
                        />
                        <h3>Question {index+1}</h3>
                        <span className="topic">{question.subject}</span>
                    </div>
                    <div className="dropdown">
                        <Arrow1 
                            className="arrow"
                            rotation={showDetails[index] ? 180 : 0}
                        />
                    </div>
                </div>
                {showDetails[index] &&
                <div className="card-body">
                    <span>{question.question}</span>
                    {/**FIXME: Add new RadioViewOnly.tsx component to use here, with custom color options for answer options to signify right/wrong */}
                    <RadioViewOnly
                        options={
                            question.options.map
                            ((opt, i) => ({
                                label: opt,
                                value: String(i),
                            })) ?? []
                        }
                        selectedValue={selectedAnswers[index]?.answer ?? ""}
                        correctValue={String(question.answer)}
                        name={`question-${index}`}
                    />
                </div>
                }
            </div>
        )
    })

    return(
        <div className="question-review">
            {questionCards}
        </div>
    )
}