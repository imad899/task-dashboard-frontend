import axios from "axios";

const baseURL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const API = axios.create({
  baseURL,
  headers: { "Content-Type": "application/json" },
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
