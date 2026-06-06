import api from "./axios";

export const fetchTasks = (params) => api.get("/tasks", { params });
export const fetchStats = () => api.get("/tasks/stats");
export const createTask = (data) => api.post("/tasks", data);
export const updateTask = (id, data) => api.put(`/tasks/${id}`, data);
export const deleteTask = (id) => api.delete(`/tasks/${id}`);
export const toggleTask = (id) => api.patch(`/tasks/${id}/toggle`);
