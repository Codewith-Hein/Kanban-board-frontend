export type Priority = "LOW" | "MEDIUM" | "HIGH";

export type Role = "SUPER_ADMIN" | "USER";

export interface UserSummary {
  id: number;
  username: string;
  email: string;
  displayName: string;
  role: Role;
  avatarColor: string;
}

export interface AuthResponse {
  accessToken: string;
  user: UserSummary;
}

export interface LoginRequest {
  usernameOrEmail: string;
  password: string;
}

export interface RegisterRequest {
  username: string;
  email: string;
  password: string;
  displayName: string;
}

export type DueFilter =
  | "ALL"
  | "OVERDUE"
  | "TODAY"
  | "THIS_WEEK"
  | "NO_DUE_DATE";

export interface BaseResponse<T> {
  status: number;
  message: string;
  data: T;
  errors: Record<string, string> | null;
}

export type ApiErrorResponse = BaseResponse<null>;

export interface Task {
  taskId: number;
  columnId: number;
  title: string | null;
  description: string | null;
  position: number;
  priority: Priority;
  dueDate: string | null;
  createdAt: string | null;
  updatedAt: string | null;
  assignee: UserSummary | null;
}

export interface CreateTaskRequest {
  title: string;
  description: string;
  position?: number;
  columnId: number;
  priority: Priority;
  dueDate?: string | null;
  assigneeId?: number | null;
}

export interface UpdateTaskRequest {
  title: string;
  description: string;
  position: number;
  priority: Priority;
  dueDate?: string | null;
  assigneeId?: number | null;
}

export interface MoveTaskRequest {
  columnId: number;
  position: number;
}

export interface BoardColumnType {
  columnId: number;
  boardId: number;
  title: string;
  position: number;
  tasks: Task[];
}

export interface CreateBoardColumnRequest {
  boardId: number;
  title: string;
  position: number;
}

export interface UpdateBoardColumnRequest {
  title: string;
  position: number;
}

export interface UpdateBoardColumnResponse {
  columnId?: number;
  boardId?: number;
  title: string;
  position: number;
}

export interface BoardSummary {
  id: number;
  name: string;
  personal: boolean;
  owner: UserSummary | null;
  members: UserSummary[];
}

export interface BoardDetail {
  id: number;
  name: string;
  personal: boolean;
  owner: UserSummary | null;
  members: UserSummary[];
  boardColumnResponseList: BoardColumnType[];
}

export interface BoardRequest {
  name: string;
  personal?: boolean;
  memberIds?: number[];
}
