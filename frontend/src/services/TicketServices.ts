import api from "../api";

export type Ticket = {
  id: number;
  title: string;
  description: string;
  status: string;
  priority: string;
  requester_id: number;
  assignee_id?: number | null;
  category_id?: number | null;
  team_id?: number | null;
  created_at?: string;
};

export type Comment = {
  id: number;
  content: string;
  ticket_id: number;
  user_id: number;
  created_at?: string;
};

export type TicketHistory = {
  id: number;
  field_changed: string;
  old_value: string | null;
  new_value: string | null;
  ticket_id: number;
  changed_by: number;
  created_at?: string;
};

export const getTickets = async (): Promise<Ticket[]> => {
  const res = await api.get("/tickets");
  return res.data;
};

export const getTicketById = async (id: number): Promise<Ticket> => {
  const res = await api.get(`/tickets/${id}`);
  return res.data;
};

export const getCommentsByTicket = async (
  ticketId: number
): Promise<Comment[]> => {
  const res = await api.get(`/tickets/${ticketId}/comments`);
  return res.data;
};

export const getHistoryByTicket = async (
  ticketId: number
): Promise<TicketHistory[]> => {
  const res = await api.get(`/tickets/${ticketId}/history`);
  return res.data;
};

export const createTicket = async (data: {
  title: string;
  description: string;
  priority: string;
  requester_id: number;
  category_id: number;
  team_id: number;
}): Promise<Ticket> => {
  const res = await api.post("/tickets", data);
  return res.data;
};

export const updateTicket = async (
  id: number,
  data: Partial<{
    title: string;
    description: string;
    status: string;
    priority: string;
    assignee_id: number | null;
    category_id: number;
    team_id: number;
  }>
): Promise<Ticket> => {
  const res = await api.put(`/tickets/${id}`, data);
  return res.data;
};

export const deleteTicket = async (id: number) => {
  const res = await api.delete(`/tickets/${id}`);
  return res.data;
};

export const createComment = async (
  ticketId: number,
  content: string
): Promise<Comment> => {
  const res = await api.post(`/tickets/${ticketId}/comments`, {
    content,
  });
  return res.data;
};