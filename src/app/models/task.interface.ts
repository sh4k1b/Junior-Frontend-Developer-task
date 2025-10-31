export interface Task {
  id: number;
  name: string;
  status: 'Completed' | 'Pending' | 'Planned';
  date: string;
  description: string;
}

export interface TaskFilters {
  name: string;
  date: string;
  status: string;
}
