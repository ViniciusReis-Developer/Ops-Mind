import api from "../api";

export const getTotalTickets = async () => {
  const res = await api.get("/metrics/total");
  return res.data;
};

export const getTicketsByStatus = async () => {
  const res = await api.get("/metrics/by-status");
  return res.data;
};

export const getCriticalTickets = async () => {
  const res = await api.get("/metrics/critical");
  return res.data;
};