import { Module, OnModuleInit } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Task } from './task.entity';
import { TaskController } from './task.controller';
import { TaskService } from './task.service';
import { TaskRepository } from './task.repository';
import { AuthContextService } from '../auth/auth-context.service';
import { AuthGuard } from '../auth/auth.guard';

@Module({
  imports: [TypeOrmModule.forFeature([Task])],
  controllers: [TaskController],
  providers: [
    TaskService,
    TaskRepository,
    AuthContextService,
    AuthGuard,
  ],
})
export class TaskModule implements OnModuleInit {
  constructor(private readonly repository: TaskRepository) {}

  async onModuleInit() {
    await this.repository.seed();
  }
}
