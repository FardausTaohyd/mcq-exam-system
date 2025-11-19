import { CreateQuestionDto } from './dto/create-question.dto';
import { UpdateQuestionDto } from './dto/update-question.dto';
import { PrismaService } from '../prisma.service';
export declare class QuestionsService {
    private prisma;
    constructor(prisma: PrismaService);
    create(createQuestionDto: CreateQuestionDto): any;
    findAll(): any;
    findOne(id: number): any;
    update(id: number, updateQuestionDto: UpdateQuestionDto): any;
    remove(id: number): any;
}
