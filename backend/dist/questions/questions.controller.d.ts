import { QuestionsService } from './questions.service';
import { CreateQuestionDto } from './dto/create-question.dto';
import { UpdateQuestionDto } from './dto/update-question.dto';
export declare class QuestionsController {
    private readonly questionsService;
    constructor(questionsService: QuestionsService);
    create(createQuestionDto: CreateQuestionDto): any;
    findAll(): any;
    findOne(id: string): any;
    update(id: string, updateQuestionDto: UpdateQuestionDto): any;
    remove(id: string): any;
}
