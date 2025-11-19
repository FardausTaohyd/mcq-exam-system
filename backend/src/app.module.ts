import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { QuestionsModule } from './questions/questions.module';
import { ExamsModule } from './exams/exams.module';
import { PrismaService } from './prisma.service';

@Module({
  imports: [QuestionsModule, ExamsModule],
  controllers: [AppController],
  providers: [AppService, PrismaService],
})
export class AppModule { }
