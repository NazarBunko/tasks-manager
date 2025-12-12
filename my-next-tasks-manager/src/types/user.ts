export interface User {
  id: string;
  name: string | null;
  role: "Employer" | "Worker" | null;
  email: string | null;
  unread_messages_count: number | null;
  rating_array: number[] | null;
  average_rating: number | null;
}
