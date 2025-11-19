'use client';

import { useRouter } from 'next/navigation';
import { startExam } from './lib/api';

export default function HomePage() {
  const router = useRouter();

  const handleStartExam = async () => {
    try {
      const exam = await startExam();
      // Store exam data in local storage or context if needed, or just pass ID
      localStorage.setItem('currentExam', JSON.stringify(exam));
      router.push(`/exam/${exam.examId}`);
    } catch (error) {
      console.error('Failed to start exam:', error);
      alert('Failed to start exam. Please try again.');
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-blue-500 to-purple-600 text-white">
      <h1 className="text-5xl font-bold mb-8">MCQ Exam System</h1>
      <p className="text-xl mb-8">Test your knowledge with random questions!</p>
      <button
        onClick={handleStartExam}
        className="bg-white text-blue-600 font-bold py-3 px-8 rounded-full shadow-lg hover:bg-gray-100 transition duration-300 transform hover:scale-105"
      >
        Start Exam
      </button>
      <div className="mt-8">
        <a href="/admin" className="text-sm underline opacity-70 hover:opacity-100">Admin Dashboard</a>
      </div>
    </div>
  );
}
