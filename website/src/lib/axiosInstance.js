// lib/axios.js
import axios from 'axios';

// In production the deploy workflow sets no .env, so the fallback applies.
// nginx routes /api/ to the global backend.
// In local dev, Next.js rewrites /api/* → https://www.timewatchglobal.com/api/*
// so we use a relative URL to avoid CORS issues.
const isServer = typeof window === "undefined";
const baseURL =
  process.env.NEXT_PUBLIC_API_URL ||
  (isServer ? "https://www.timewatchglobal.com/api" : "/api");

const axiosInstance = axios.create({ baseURL });

export default axiosInstance;
