export interface Task {
  id: number;
  title: string;
  description: string;
  budget: number;
  finalBudget: number | null;
  category_id: number;
  employer_id: string;
  worker_id: string | null;
  applied_worker_ids: string[];
  created_at: string;
  location: string | null; 
  deadline: string | null;
  status: 'Open' | 'Assigned' | 'Completed' | 'Applied' | 'Cancelled';
}