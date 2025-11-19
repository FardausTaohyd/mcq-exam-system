import { CreateExamDto } from './dto/create-exam.dto';
import { UpdateExamDto } from './dto/update-exam.dto';
import { PrismaService } from '../prisma.service';
export declare class ExamsService {
    private prisma;
    constructor(prisma: PrismaService);
    create(createExamDto: CreateExamDto): Promise<{
        examId: number;
        questions: any;
    }>;
    submit(examId: number, answers: {
        questionId: number;
        selectedOptionIndex: number;
    }[]): Promise<{
        examId: any;
        score: number;
        total: number;
        results: never[];
    }>;
    findAll(): any;
    findOne(id: number): any;
    update(id: number, updateExamDto: UpdateExamDto): string;
    remove(id: number): string;
}
