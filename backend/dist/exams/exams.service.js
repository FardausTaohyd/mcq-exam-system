"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ExamsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma.service");
let ExamsService = class ExamsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(createExamDto) {
        const allQuestions = await this.prisma.question.findMany();
        const shuffled = allQuestions.sort(() => 0.5 - Math.random());
        const selectedQuestions = shuffled.slice(0, 5);
        return {
            examId: Date.now(),
            questions: selectedQuestions.map(q => ({
                id: q.id,
                text: q.text,
                options: q.options,
            })),
        };
    }
    async submit(examId, answers) {
        let score = 0;
        const results = [];
        for (const answer of answers) {
            const question = await this.prisma.question.findUnique({ where: { id: answer.questionId } });
            if (question) {
                const isCorrect = question.correctOptionIndex === answer.selectedOptionIndex;
                if (isCorrect)
                    score++;
                results.push({
                    questionId: question.id,
                    isCorrect,
                    correctOptionIndex: question.correctOptionIndex,
                });
            }
        }
        const exam = await this.prisma.exam.create({
            data: {
                score,
                total: answers.length,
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
    findOne(id) {
        return this.prisma.exam.findUnique({ where: { id } });
    }
    update(id, updateExamDto) {
        return `This action updates a #${id} exam`;
    }
    remove(id) {
        return `This action removes a #${id} exam`;
    }
};
exports.ExamsService = ExamsService;
exports.ExamsService = ExamsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], ExamsService);
//# sourceMappingURL=exams.service.js.map