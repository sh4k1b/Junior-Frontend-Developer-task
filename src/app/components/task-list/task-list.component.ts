import { DatePipe, NgClass } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Task } from '../../models/task.interface';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [NgClass, DatePipe],
  templateUrl: './task-list.component.html',
  styleUrl: './task-list.component.scss',
})
export class TaskListComponent {
  @Input() tasks: Task[] = [];
  @Output() taskToggled = new EventEmitter<Task>();

  protected expandedTasks = new Set<number>();

  toggleCompleted(task: Task) {
    this.taskToggled.emit(task);
  }

  toggleDescription(taskId: number) {
    if (this.expandedTasks.has(taskId)) {
      this.expandedTasks.delete(taskId);
    } else {
      this.expandedTasks.add(taskId);
    }
  }

  isDescriptionVisible(taskId: number): boolean {
    return this.expandedTasks.has(taskId);
  }

  getStatusClass(status: string): string {
    return status.toLowerCase();
  }
}
