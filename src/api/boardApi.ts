import type {
  BaseResponse,
  BoardDetail,
  BoardRequest,
  BoardSummary,
  UserSummary,
} from "../types/Kanban";
import { axiosClient } from "./axiosClient";

export const getAllBoards = async (): Promise<BoardSummary[]> => {
  const response =
    await axiosClient.get<BaseResponse<BoardSummary[]>>("/board");
  return response.data.data;
};

export const createBoard = async (
  data: BoardRequest,
): Promise<BoardSummary> => {
  const response = await axiosClient.post<BaseResponse<BoardSummary>>(
    "/board",
    data,
  );
  return response.data.data;
};

export const getByBoardId = async (id: number): Promise<BoardDetail> => {
  const response = await axiosClient.get<BaseResponse<BoardDetail>>(
    `/board/${id}`,
  );
  return response.data.data;
};

export const updateBoard = async (
  id: number,
  data: BoardRequest,
): Promise<BoardSummary> => {
  const response = await axiosClient.put<BaseResponse<BoardSummary>>(
    `/board/${id}`,
    data,
  );
  return response.data.data;
};

export const deleteBoard = async (id: number): Promise<void> => {
  await axiosClient.delete<BaseResponse<void>>(`/board/${id}`);
};

export const getBoardMembers = async (id: number): Promise<UserSummary[]> => {
  const response = await axiosClient.get<BaseResponse<UserSummary[]>>(
    `/board/${id}/members`,
  );
  return response.data.data;
};

export const updateBoardMembers = async (
  id: number,
  memberIds: number[],
): Promise<BoardSummary> => {
  const response = await axiosClient.put<BaseResponse<BoardSummary>>(
    `/board/${id}/members`,
    { memberIds },
  );
  return response.data.data;
};
