import {
  CanActivate,
  ExecutionContext,
  Injectable,
  ForbiddenException,
  NotFoundException,
} from '@nestjs/common';
import { TaskService } from 'src/task/task.service';

@Injectable()
export class TaskOwnerGuard implements CanActivate {
  constructor(private readonly taskService: TaskService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();
    const user = request.user;
    const taskId = parseInt(request.params.id);

    if (isNaN(taskId)) {
      return false;
    }

    const task = await this.taskService.findOne(taskId);

    if (!task) {
      throw new NotFoundException();
    }

    if (task.employer_id !== user.id) {
      throw new ForbiddenException();
    }

    return true;
  }
}
