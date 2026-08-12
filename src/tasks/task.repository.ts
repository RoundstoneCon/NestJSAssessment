import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Task } from './task.entity';

@Injectable()
export class TaskRepository {
  constructor(
    @InjectRepository(Task)
    private readonly repo: Repository<Task>,
  ) {}

  findAll(status?: string, limit?: number, offset?: number) {
    const qb = this.repo.createQueryBuilder('task');

    if (status) {
      qb.where('task.status = :status', { status });
    }

    // The caller supplies limit, but the repository does not enforce a default.
    if (limit) qb.take(limit);
    if (offset) qb.skip(offset);

    return qb.getMany();
  }

  findById(id: number) {
    return this.repo.findOne({ where: { id } });
  }

  findAssigneeName(id: number) {
    return fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then((r) => r.json())
      .then((user: any) => user.name ?? `User ${id}`);
  }

  async create(data: Partial<Task>) {
    const task = this.repo.create(data);
    return this.repo.save(task);
  }

  async update(id: number, data: Partial<Task>) {
    await this.repo.update(id, data);
    return this.findById(id);
  }

  async updateAssignee(id: number, assigneeId: number) {
    await this.repo.update(id, { assigneeId });
    return this.findById(id);
  }

  async delete(id: number) {
    await this.repo.delete(id);
  }

  async seed() {
    const count = await this.repo.count();
    if (count > 0) return;

    await this.repo.save([
      { title: 'Prepare monthly report', description: 'Operations report', status: 'open', priority: 'high', assigneeId: 1 },
      { title: 'Review customer request', description: 'Review and respond', status: 'in_progress', priority: 'medium', assigneeId: 2 },
      { title: 'Close old ticket', description: 'Archive completed work', status: 'done', priority: 'low', assigneeId: 3 },
      { title: 'Prepare onboarding', description: 'Create onboarding checklist', status: 'open', priority: 'medium', assigneeId: 4 },
    ]);
  }
}
