'use client';

import { useState } from 'react';
import { createQuestion } from '../lib/api';

export default function AdminPage() {
    const [text, setText] = useState('');
    const [options, setOptions] = useState(['', '', '', '']);
    const [correctOptionIndex, setCorrectOptionIndex] = useState(0);
    const [message, setMessage] = useState('');

    const handleOptionChange = (index: number, value: string) => {
        const newOptions = [...options];
        newOptions[index] = value;
        setOptions(newOptions);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await createQuestion({ text, options, correctOptionIndex });
            setMessage('Question added successfully!');
            setText('');
            setOptions(['', '', '', '']);
            setCorrectOptionIndex(0);
        } catch (error) {
            setMessage('Failed to add question.');
            console.error(error);
        }
    };

    return (
        <div className="min-h-screen bg-gray-100 p-8">
            <div className="max-w-2xl mx-auto bg-white p-6 rounded-lg shadow-md">
                <h1 className="text-2xl font-bold mb-6">Admin: Add Question</h1>
                {message && <p className="mb-4 text-center text-green-600">{message}</p>}
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Question Text</label>
                        <input
                            type="text"
                            value={text}
                            onChange={(e) => setText(e.target.value)}
                            className="mt-1 block w-full p-2 border border-gray-300 rounded-md"
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Options</label>
                        {options.map((option, index) => (
                            <div key={index} className="flex items-center mt-2">
                                <input
                                    type="radio"
                                    name="correctOption"
                                    checked={correctOptionIndex === index}
                                    onChange={() => setCorrectOptionIndex(index)}
                                    className="mr-2"
                                />
                                <input
                                    type="text"
                                    value={option}
                                    onChange={(e) => handleOptionChange(index, e.target.value)}
                                    className="block w-full p-2 border border-gray-300 rounded-md"
                                    placeholder={`Option ${index + 1}`}
                                    required
                                />
                            </div>
                        ))}
                    </div>
                    <button
                        type="submit"
                        className="w-full bg-blue-600 text-white p-2 rounded-md hover:bg-blue-700"
                    >
                        Add Question
                    </button>
                </form>
            </div>
        </div>
    );
}
