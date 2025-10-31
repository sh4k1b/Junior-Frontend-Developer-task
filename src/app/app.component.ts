import { Component, ViewChild } from '@angular/core';
import { AddTaskModalComponent } from './components/add-task-modal/add-task-modal.component';
import { TaskFiltersComponent } from './components/task-filters/task-filters.component';
import { TaskListComponent } from './components/task-list/task-list.component';
import { Task, TaskFilters } from './models/task.interface';

@Component({
  selector: 'app-root',
  imports: [TaskListComponent, TaskFiltersComponent, AddTaskModalComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  standalone: true,
})
export class AppComponent {
  @ViewChild(AddTaskModalComponent) addTaskModal!: AddTaskModalComponent;

  title = 'junior-frontend-developer-task';

  private nextId = 4;

  protected allTasks: Task[] = [
    {
      id: 1,
      name: 'Zrobić zakupy spożywcze',
      status: 'Completed',
      date: '2025-05-01',
      description: 'Muszę kupić mleko, mąkę i jajka.',
    },
    {
      id: 2,
      name: 'Opłacić rachunki',
      status: 'Pending',
      date: '2025-05-10',
      description: 'Tylko nie odkładaj tego na inny dzień!',
    },
    {
      id: 3,
      name: 'Urodziny mamy',
      status: 'Planned',
      date: '2025-05-15',
      description: 'Kupić kwiaty i tort.',
    },
  ];

  protected filteredTasks: Task[] = [...this.allTasks];
  protected currentFilters: TaskFilters = { name: '', date: '', status: '' };

  onTaskToggled(task: Task) {
    task.status = task.status === 'Completed' ? 'Planned' : 'Completed';
    this.applyFilters();
  }

  onFiltersChanged(filters: TaskFilters) {
    this.currentFilters = filters;
    this.applyFilters();
  }

  onTaskAdded(newTask: Omit<Task, 'id'>) {
    const task: Task = {
      ...newTask,
      id: this.nextId++,
    };
    this.allTasks.push(task);
    this.applyFilters();
  }

  showAddTaskModal() {
    this.addTaskModal.show();
  }

  private applyFilters() {
    this.filteredTasks = this.allTasks.filter((task) => {
      const matchesName =
        !this.currentFilters.name ||
        task.name
          .toLowerCase()
          .includes(this.currentFilters.name.toLowerCase());

      const matchesDate =
        !this.currentFilters.date || task.date === this.currentFilters.date;

      const matchesStatus =
        !this.currentFilters.status ||
        task.status === this.currentFilters.status;

      return matchesName && matchesDate && matchesStatus;
    });
  }

  getTasksCount(): {
    total: number;
    completed: number;
    pending: number;
    planned: number;
  } {
    return {
      total: this.filteredTasks.length,
      completed: this.filteredTasks.filter((t) => t.status === 'Completed')
        .length,
      pending: this.filteredTasks.filter((t) => t.status === 'Pending').length,
      planned: this.filteredTasks.filter((t) => t.status === 'Planned').length,
    };
  }
}
