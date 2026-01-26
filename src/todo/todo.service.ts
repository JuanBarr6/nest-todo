import { Injectable, NotFoundException } from '@nestjs/common';
import { Todo } from './todo.entity';

@Injectable()
export class TodoService {
  private todos: Todo[] = [
    {
      id: 1,
      title: 'Sample Todo 1',
      description: 'This is a sample todo item',
      isCompleted: false,
    },
    {
      id: 2,
      title: 'Sample Todo 2',
      description: 'This is another sample todo item',
      isCompleted: true,
    },
  ];

  findAll(): Todo[] {
    return this.todos;
  }

  findOne(id: number): Todo | undefined {
    const todo = this.todos.find((todo) => todo.id === id);

    if (!todo) throw new NotFoundException(`Todo with ID ${id} not found`);

    return todo;
  }
}
