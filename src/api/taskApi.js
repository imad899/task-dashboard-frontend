import axios from "axios";

const baseURL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const API = axios.create({
  baseURL,
  headers: { "Content-Type": "application/json" },
  timeout: 90000,
});

export const fetchTasks = async (priority) => {
  const params = priority && priority !== "all" ? { priority } : {};
  const { data } = await API.get("/tasks", { params });
  return data;
};

export const createTask = async (task) => {
  const { data } = await API.post("/tasks", task);
  return data;
};

export const updateTask = async (id, updates) => {
  const { data } = await API.put(`/tasks/${id}`, updates);
  return data;
};

export const deleteTask = async (id) => {
  const { data } = await API.delete(`/tasks/${id}`);
  return data;
};

// Subtask API calls
export const addSubtask = async (taskId, title) => {
  const { data } = await API.post(`/tasks/${taskId}/subtasks`, { title });
  return data;
};

export const toggleSubtask = async (taskId, subtaskId) => {
  const { data } = await API.patch(`/tasks/${taskId}/subtasks/${subtaskId}`);
  return data;
};

export const deleteSubtask = async (taskId, subtaskId) => {
  const { data } = await API.delete(`/tasks/${taskId}/subtasks/${subtaskId}`);
  return data;
};
