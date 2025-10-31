import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TaskFilters } from '../../models/task.interface';

@Component({
  selector: 'app-task-filters',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './task-filters.component.html',
  styleUrl: './task-filters.component.scss',
})
export class TaskFiltersComponent {
  @Output() filtersChanged = new EventEmitter<TaskFilters>();

  protected filters: TaskFilters = {
    name: '',
    date: '',
    status: '',
  };

  onFilterChange() {
    this.filtersChanged.emit({ ...this.filters });
  }

  clearFilters() {
    this.filters = {
      name: '',
      date: '',
      status: '',
    };
    this.onFilterChange();
  }
}
