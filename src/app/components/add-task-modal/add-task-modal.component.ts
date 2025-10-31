import { NgClass } from '@angular/common';
import {
  Component,
  ElementRef,
  EventEmitter,
  Output,
  ViewChild,
} from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Task } from '../../models/task.interface';

@Component({
  selector: 'app-add-task-modal',
  standalone: true,
  imports: [FormsModule, NgClass],
  templateUrl: './add-task-modal.component.html',
  styleUrl: './add-task-modal.component.scss',
})
export class AddTaskModalComponent {
  @Output() taskAdded = new EventEmitter<Omit<Task, 'id'>>();
  @ViewChild('addTaskModal') modal!: ElementRef;

  protected newTask = {
    name: '',
    status: 'Planned' as const,
    date: '',
    description: '',
  };

  protected isVisible = false;

  show() {
    this.isVisible = true;
    this.resetForm();
  }

  hide() {
    this.isVisible = false;
  }

  onSubmit(form: NgForm) {
    if (form.valid && this.isDateValid()) {
      this.taskAdded.emit({ ...this.newTask });
      this.hide();
      this.resetForm();
    }
  }

  private resetForm() {
    this.newTask = {
      name: '',
      status: 'Planned',
      date: '',
      description: '',
    };
  }

  isDateValid(): boolean {
    if (!this.newTask.date) return false;
    const selectedDate = new Date(this.newTask.date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return selectedDate >= today;
  }

  getMinDate(): string {
    const today = new Date();
    return today.toISOString().split('T')[0];
  }
}
