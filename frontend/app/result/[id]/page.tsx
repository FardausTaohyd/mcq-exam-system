'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';

interface ResultData {
    examId: number;
    score: number;
    total: number;
    results: {
        questionId: number;
        isCorrect: boolean;
        correctOptionIndex: number;
    }[];
}

interface Question {
    id: number;
    text: string;
    options: string[];
}

interface ExamData {
    examId: number;
    questions: Question[];
}

export default function ResultPage() {
    const params = useParams();
    const router = useRouter();
    const [resultData, setResultData] = useState<ResultData | null>(null);
    const [examData, setExamData] = useState<ExamData | null>(null);

    useEffect(() => {
        const storedResult = localStorage.getItem('examResult');
        const storedExam = localStorage.getItem('currentExam');

        if (storedResult) {
            const parsedResult = JSON.parse(storedResult);
            if (parsedResult.examId.toString() === params.id) {
                setResultData(parsedResult);
            }
        }

        if (storedExam) {
            const parsedExam = JSON.parse(storedExam);
            if (parsedExam.examId.toString() === params.id) {
                setExamData(parsedExam);
            }
        }
    }, [params.id]);

    if (!resultData || !examData) return <div className="p-8 text-center">Loading results...</div>;

    const percentage = Math.round((resultData.score / resultData.total) * 100);

    return (
        <div className="min-h-screen bg-gray-50 p-8 flex flex-col items-center">
            <div className="max-w-3xl w-full bg-white p-8 rounded-lg shadow-lg">
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Exam Results</h1>
                    <div className="text-6xl font-bold text-blue-600 mb-2">{percentage}%</div>
                    <p className="text-gray-600">You scored {resultData.score} out of {resultData.total}</p>
                </div>

                <div className="space-y-6">
                    {examData.questions.map((question, index) => {
                        const result = resultData.results.find(r => r.questionId === question.id);
                        const isCorrect = result?.isCorrect;

                        return (
                            <div key={question.id} className={`p-4 rounded-lg border ${isCorrect ? 'border-green-200 bg-green-50' : 'border-red-200 bg-red-50'}`}>
                                <h3 className="font-semibold text-lg mb-2">
                                    {index + 1}. {question.text}
                                </h3>
                                <div className="space-y-2">
                                    {question.options.map((option, optIndex) => {
                                        const isCorrectOption = result?.correctOptionIndex === optIndex;
                                        return (
                                            <div key={optIndex} className={`p-2 rounded ${isCorrectOption ? 'bg-green-200 font-medium' : ''}`}>
                                                {option} {isCorrectOption && '✓'}
                                            </div>
                                        );
                                    })}
                                </div>
                                {!isCorrect && (
                                    <p className="mt-2 text-red-600 text-sm font-medium">Incorrect</p>
                                )}
                            </div>
                        );
                    })}
                </div>

                <div className="mt-8 text-center">
                    <button
                        onClick={() => router.push('/')}
                        className="bg-blue-600 text-white px-6 py-3 rounded-full font-bold hover:bg-blue-700 transition"
                    >
                        Take Another Exam
                    </button>
                </div>
            </div>
        </div>
    );
}
