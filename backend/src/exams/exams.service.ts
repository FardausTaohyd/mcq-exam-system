import { Injectable } from '@nestjs/common';
import { CreateExamDto } from './dto/create-exam.dto';
import { UpdateExamDto } from './dto/update-exam.dto';
import { PrismaService } from '../prisma.service';

@Injectable()
export class ExamsService {
  constructor(private prisma: PrismaService) { }

  async create(createExamDto: CreateExamDto) {
    // 1. Fetch all questions (or a subset)
    const allQuestions = await this.prisma.question.findMany();

    // 2. Randomly select 5 questions (simple implementation)
    const shuffled = allQuestions.sort(() => 0.5 - Math.random());
    const selectedQuestions = shuffled.slice(0, 5);

    // 3. Create Exam record (initially score 0)
    // Note: In a real app, we might store the specific questions selected for this exam in a relation.
    // For simplicity here, we just return the questions to the user and expect them to submit answers.
    // We'll calculate the score upon submission or just return the questions now.

    // Let's assume this method is "Start Exam"
    return {
      examId: Date.now(), // Mock ID if we don't save exam yet, or save it:
      questions: selectedQuestions.map(q => ({
        id: q.id,
        text: q.text,
        options: q.options,
      })), // Hide correct answer
    };
  }

  async submit(examId: number, answers: { questionId: number; selectedOptionIndex: number }[]) {
    let score = 0;
    const results = [];

    for (const answer of answers) {
      const question = await this.prisma.question.findUnique({ where: { id: answer.questionId } });
      if (question) {
        const isCorrect = question.correctOptionIndex === answer.selectedOptionIndex;
        if (isCorrect) score++;
        results.push({
          questionId: question.id,
          isCorrect,
          correctOptionIndex: question.correctOptionIndex,
        });
      }
    }

    // Save result to DB
    const exam = await this.prisma.exam.create({
      data: {
        score,
        total: answers.length,
        // userId: ... (if auth)
      },
    });

    return {
      examId: exam.id,
      score,
      total: answers.length,
      results,
    };
  }

  findAll() {
    return this.prisma.exam.findMany();
  }

  findOne(id: number) {
    return this.prisma.exam.findUnique({ where: { id } });
  }

  update(id: number, updateExamDto: UpdateExamDto) {
    return `This action updates a #${id} exam`;
  }

  remove(id: number) {
    return `This action removes a #${id} exam`;
  }
}
