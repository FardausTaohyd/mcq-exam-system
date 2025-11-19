import { ExamsService } from './exams.service';
import { CreateExamDto } from './dto/create-exam.dto';
import { UpdateExamDto } from './dto/update-exam.dto';
export declare class ExamsController {
    private readonly examsService;
    constructor(examsService: ExamsService);
    create(createExamDto: CreateExamDto): Promise<{
        examId: number;
        questions: any;
    }>;
    submit(body: {
        examId: number;
        answers: {
            questionId: number;
            selectedOptionIndex: number;
        }[];
    }): Promise<{
        examId: any;
        score: number;
        total: number;
        results: never[];
    }>;
    findAll(): any;
    findOne(id: string): any;
    update(id: string, updateExamDto: UpdateExamDto): string;
    remove(id: string): string;
}
