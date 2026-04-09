export type UserRole = "user" | "admin";

export interface User {
  id: string;
  role?: UserRole;
  name: string;
  gender?: string | null;
  age?: string | null;
  phonenumber?: string | null;
  education?: string | null;
  workout?: string | null;
  readnwrite?: string | null;
  sleeping?: string | null;
  smoking?: string | null;
  quitsmoke?: string | null;
  smokedeep?: string | null;
  salary?: string | null;
  diet?: string | null;
  environment?: string | null;
  ADhistory?: string | null;
  disease?: string | null;
  TBI?: string | null;
}

export interface AuthState {
  token: string;
  user: User | null;
  isAuthenticated: boolean;
}

export interface FilterState {
  query: string;
  gender: string;
  education: string;
  smoking: string;
}

export type TaskStatus = "idle" | "recording" | "stopped" | "uploading" | "completed" | "failed";

export interface CollectorTaskState {
  status: TaskStatus;
  testType: "pic" | "mmse" | "moca";
  duration: number;
  startTime: string;
}

export interface AppState {
  auth: AuthState;
  loading: boolean;
  filters: FilterState;
  collectorTask: CollectorTaskState;
}

export interface ApiEnvelope<T> {
  success: boolean;
  message: string;
  data: T;
  errorCode?: string;
}

export interface AuthPayload {
  id: string;
  password: string;
  role?: UserRole;
}

export interface RegisterPayload {
  id: string;
  password: string;
  confirmPassword: string;
}

export type UserFormPayload = Partial<User> & {
  id: string;
  password?: string;
};

export interface TestHistoryItem {
  recordId: number;
  testDate: string;
  startTime?: string | null;
  totalScore?: string | null;
}

