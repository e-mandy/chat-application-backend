import { create } from "zustand";
import { axiosInstance } from "../lib/axios";

interface AuthUserState {
  authUser?: {
    email: string;
    password: string;
  } | null;
  isCheckingAuth: boolean;
  checkAuth: () => void;
}

export const useAuthStore = create<AuthUserState>((set) => ({
  authUser: null,
  isCheckingAuth: true,

  checkAuth: async () => {
    try {
      const res = await axiosInstance.get("/auth/check");
      set({ authUser: res.data });
    } catch (error) {
      console.log("Error in authCheck:", error);
      set({ authUser: null });
    } finally {
      set({ isCheckingAuth: false });
    }
  },
}));
