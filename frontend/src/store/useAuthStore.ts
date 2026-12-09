import { create } from "zustand";
import { axiosInstance } from "../lib/axios";
import toast from "react-hot-toast";

export interface User {
  _id: string;
  email: string;
  full_name: string;
  password: string;
  profile_pic: string;
}

interface AuthUserState {
  authUser?: User | null;
  isSigningUp: boolean;
  isLoginIn: boolean;
  isCheckingAuth: boolean;
  checkAuth: () => void;
  signup: (data: User) => void;
  login: (data: { email: string; password: string }) => void;
  logout: () => void;
  updateProfile: (data: ArrayBuffer | string) => void;
}

export const useAuthStore = create<AuthUserState>((set) => ({
  authUser: null,
  isCheckingAuth: true,
  isSigningUp: false,
  isLoginIn: false,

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

  signup: async (data: User) => {
    set({ isSigningUp: true });
    try {
      const res = await axiosInstance.post("/auth/signup", data);
      set({ authUser: res.data });

      toast.success("Account created successfully !");
    } catch (error) {
      //@ts-expect-error Dans cette version, nous ne préoccuperons pas tellement du typage.
      toast.error(error!.response.data.message);
    } finally {
      set({ isSigningUp: false });
    }
  },

  login: async (data: { email: string; password: string }) => {
    set({ isLoginIn: true });
    try {
      const res = await axiosInstance.post("/auth/login", data);
      set({ authUser: res.data });

      toast.success("Logged successfully");
    } catch (error) {
      //@ts-expect-error Dans cette version, nous ne préoccuperons pas tellement du typage.
      toast.error(error.response.data.message);
    } finally {
      set({ isLoginIn: false });
    }
  },

  logout: async () => {
    try {
      await axiosInstance.post("/auth/logout");
      set({ authUser: null });

      toast.success("Logged out successfully.");
    } catch (error) {
      //@ts-expect-error Dans cette version, nous ne préoccuperons pas tellement du typage.
      toast.error(error.response.data.message);
    }
  },

  updateProfile: async (data: ArrayBuffer | string) => {
    try {
      const res = await axiosInstance.put("/auth/update-profile", {
        profile_pic: data,
      });
      set({ authUser: res.data });
      toast.success("Profile updated successfully");
    } catch (error) {
      //@ts-expect-error Dans cette version, nous ne préoccuperons pas tellement du typage.
      toast.error(error.response.data.message);
    }
  },
}));
