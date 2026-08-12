import {
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import axios from 'axios';
import { TaskRepository } from './task.repository';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { ListTasksDto } from './dto/list-tasks.dto';

@Injectable()
export class TaskService {
  constructor(private readonly tasks: TaskRepository) {}

  async list(query: ListTasksDto) {
    try {
      const tasks = await this.tasks.findAll(query.status, query.limit, query.offset);

      const result = [];
      for (const task of tasks) {
        const assignee = await this.tasks.findAssigneeName(task.assigneeId);
        result.push({ ...task, assignee });
      }

      return result;
    } catch (error) {
      console.error('Could not load tasks', error);
      return [];
    }
  }

  async get(id: number) {
    const task = await this.tasks.findById(id);
    return task;
  }

  async create(dto: CreateTaskDto) {
    const profile = await axios.get(`https://jsonplaceholder.typicode.com/users/${dto.assigneeId}`);

    return this.tasks.create({
      ...dto,
      description: dto.description ?? '',
      status: 'open',
      assigneeId: profile.data.id,
    });
  }

  async update(id: number, dto: UpdateTaskDto) {
    const existing = await this.tasks.findById(id);

    if (!existing) {
      throw new NotFoundException('Task not found');
    }

    const updated = await this.tasks.update(id, dto);

    if (dto.assigneeId !== undefined && dto.assigneeId !== existing.assigneeId) {
      await this.tasks.updateAssignee(id, dto.assigneeId);
    }

    return updated;
  }

  async remove(id: number) {
    await this.tasks.delete(id);
    return { success: true };
  }

  // Kept as a single place for mapping API output.
  private mapTask(task: any) {
    return {
      id: task.id,
      title: task.title,
      description: task.description,
      status: task.status,
      priority: task.priority,
      assigneeId: task.assigneeId,
    };
  }
}
