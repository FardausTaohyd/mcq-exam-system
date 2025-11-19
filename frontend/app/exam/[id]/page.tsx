'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { submitExam, Question } from '../../lib/api';

interface ExamData {
    examId: number;
    questions: Question[];
}

export default function ExamPage() {
    const params = useParams();
    const router = useRouter();
    const [examData, setExamData] = useState<ExamData | null>(null);
    const [answers, setAnswers] = useState<{ [key: number]: number }>({});
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);

    useEffect(() => {
        const storedExam = localStorage.getItem('currentExam');
        if (storedExam) {
            const parsed = JSON.parse(storedExam);
            if (parsed.examId.toString() === params.id) {
                setExamData(parsed);
            }
        }
    }, [params.id]);

    const handleOptionSelect = (questionId: number, optionIndex: number) => {
        setAnswers((prev) => ({ ...prev, [questionId]: optionIndex }));
    };

    const handleSubmit = async () => {
        if (!examData) return;

        const formattedAnswers = Object.entries(answers).map(([qId, optIdx]) => ({
            questionId: parseInt(qId),
            selectedOptionIndex: optIdx,
        }));

        try {
            const result = await submitExam(examData.examId, formattedAnswers);
            localStorage.setItem('examResult', JSON.stringify(result));
            router.push(`/result/${examData.examId}`);
        } catch (error) {
            console.error('Failed to submit exam:', error);
            alert('Failed to submit exam.');
        }
    };

    if (!examData) return <div className="p-8 text-center">Loading exam...</div>;

    const currentQuestion = examData.questions[currentQuestionIndex];
    const isLastQuestion = currentQuestionIndex === examData.questions.length - 1;

    return (
        <div className="min-h-screen bg-gray-50 p-8 flex flex-col items-center">
            <div className="max-w-2xl w-full bg-white p-8 rounded-lg shadow-lg">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-semibold text-gray-800">Question {currentQuestionIndex + 1} of {examData.questions.length}</h2>
                    <span className="text-gray-500 text-sm">Exam ID: {examData.examId}</span>
                </div>

                <h3 className="text-2xl font-bold mb-6 text-gray-900">{currentQuestion.text}</h3>

                <div className="space-y-3">
                    {currentQuestion.options.map((option, index) => (
                        <button
                            key={index}
                            onClick={() => handleOptionSelect(currentQuestion.id, index)}
                            className={`w-full text-left p-4 rounded-md border transition-all ${answers[currentQuestion.id] === index
                                ? 'bg-blue-100 border-blue-500 text-blue-800'
                                : 'border-gray-200 hover:bg-gray-50'
                                }`}
                        >
                            {option}
                        </button>
                    ))}
                </div>

                <div className="mt-8 flex justify-between">
                    <button
                        disabled={currentQuestionIndex === 0}
                        onClick={() => setCurrentQuestionIndex((prev) => prev - 1)}
                        className="px-4 py-2 text-gray-600 disabled:opacity-50"
                    >
                        Previous
                    </button>

                    {isLastQuestion ? (
                        <button
                            onClick={handleSubmit}
                            className="px-6 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 font-bold"
                        >
                            Submit Exam
                        </button>
                    ) : (
                        <button
                            onClick={() => setCurrentQuestionIndex((prev) => prev + 1)}
                            className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                        >
                            Next
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}
