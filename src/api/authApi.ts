import type {
  AuthResponse,
  BaseResponse,
  LoginRequest,
  RegisterRequest,
  UserSummary,
} from "../types/Kanban";
import { axiosClient } from "./axiosClient";

export const loginUser = async (payload: LoginRequest): Promise<AuthResponse> => {
  const res = await axiosClient.post<BaseResponse<AuthResponse>>("/auth/login", payload);
  return res.data.data;
};

export const registerUser = async (payload: RegisterRequest): Promise<AuthResponse> => {
  const res = await axiosClient.post<BaseResponse<AuthResponse>>("/auth/register", payload);
  return res.data.data;
};

export const refreshSession = async (): Promise<AuthResponse> => {
  const res = await axiosClient.post<BaseResponse<AuthResponse>>("/auth/refresh");
  return res.data.data;
};

export const logoutUser = async (): Promise<void> => {
  await axiosClient.post<BaseResponse<null>>("/auth/logout");
};

export const getCurrentUser = async (): Promise<UserSummary> => {
  const res = await axiosClient.get<BaseResponse<UserSummary>>("/auth/me");
  return res.data.data;
};
