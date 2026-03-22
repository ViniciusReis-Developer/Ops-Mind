import api from "../api"

export type Category = {
    id: number;
    name: string;
    description?: string;
};

export type Team = {
    id: number;
    name: string;
    description?: string;
};

export type User = {
  id: number;
  name: string;
  email: string;
  role: string;
  team_id?: number | null;
};

export const getCategories = async (): Promise<Category[]> => {
  const res = await api.get("/categories/");
  return res.data;
};

export const createCategory = async (data: {
  name: string;
  description?: string;
}): Promise<Category> => {
  const res = await api.post("/categories/", data);
  return res.data;
};

export const deleteCategory = async (id: number) => {
  const res = await api.delete(`/categories/${id}`);
  return res.data;
};

export const getTeams = async (): Promise<Team[]> => {
  const res = await api.get("/teams/");
  return res.data;
};

export const createTeam = async (data: {
  name: string;
  description?: string;
}): Promise<Team> => {
  const res = await api.post("/teams/", data);
  return res.data;
};

export const deleteTeam = async (id: number) => {
  const res = await api.delete(`/teams/${id}`);
  return res.data;
};

export const getUsers = async (): Promise<User[]> => {
  const res = await api.get("user/users");
  return res.data;
};

export const createUser = async (data: {
  name: string;
  email: string;
  password: string;
  role: string;
  team_id?: number | null;
}): Promise<User> => {
  const res = await api.post("user/users", data);
  return res.data;
};

export const deleteUser = async (id: number) => {
  const res = await api.delete(`user/users/${id}`);
  return res.data;
};

export const updateCategory = async (
  id: number,
  data: {
    name: string;
    description?: string;
  }
): Promise<Category> => {
  const res = await api.put(`/categories/${id}`, data);
  return res.data;
};

export const updateTeam = async (
  id: number,
  data: {
    name: string;
    description?: string;
  }
): Promise<Team> => {
  const res = await api.put(`/teams/${id}`, data);
  return res.data;
};

export const updateUser = async (
  id: number,
  data: {
    name: string;
    email: string;
    role: string;
    team_id?: number | null;
    password?: string;
  }
): Promise<User> => {
  const res = await api.put(`user/users/${id}`, data);
  return res.data;
};