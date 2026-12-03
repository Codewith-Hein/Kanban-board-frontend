import type { BaseResponse, UserSummary } from "../types/Kanban";
import { axiosClient } from "./axiosClient";

export const getAllUsers = async (): Promise<UserSummary[]> => {
  const response = await axiosClient.get<BaseResponse<UserSummary[]>>("/users");
  return response.data.data;
};
