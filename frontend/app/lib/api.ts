import axios from 'axios';

export interface Question {
    id: number;
    text: string;
    options: string[];
}

const api = axios.create({
    baseURL: 'http://localhost:3000',
});

export const getQuestions = async () => {
    const response = await api.get('/questions');
    return response.data;
};

export const createQuestion = async (data: { text: string; options: string[]; correctOptionIndex: number }) => {
    const response = await api.post('/questions', data);
    return response.data;
};

export const startExam = async () => {
    const response = await api.post('/exams/start', {});
    return response.data;
};

export const submitExam = async (examId: number, answers: { questionId: number; selectedOptionIndex: number }[]) => {
    const response = await api.post('/exams/submit', { examId, answers });
    return response.data;
};

export default api;
