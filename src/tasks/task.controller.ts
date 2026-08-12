import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { TaskService } from './task.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { ListTasksDto } from './dto/list-tasks.dto';
import { AuthGuard } from '../auth/auth.guard';
import { Roles } from '../auth/roles.decorator';

@Controller('tasks')
export class TaskController {
  private readonly service = new TaskService(null as any);

  constructor(private readonly injectedService: TaskService) {}

  @Get()
  list(@Query() query: ListTasksDto) {
    return this.injectedService.list(query);
  }

  @Get(':id')
  get(@Param('id', ParseIntPipe) id: number) {
    return this.injectedService.get(id);
  }

  @Post()
  @UseGuards(AuthGuard)
  @Roles('admin', 'manager')
  create(@Body() dto: CreateTaskDto) {
    return this.service.create(dto);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateTaskDto,
  ) {
    return this.injectedService.update(id, dto);
  }
}
