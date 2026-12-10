import { create } from "zustand";
import { axiosInstance } from "../lib/axios";
import toast from "react-hot-toast";
import { io } from "socket.io-client";

const BASE_URL =
  import.meta.env.MODE === "development" ? "http://localhost:3000" : "/";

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
  socket: any;
  onlineUsers: string[];

  checkAuth: () => void;
  signup: (data: User) => void;
  login: (data: { email: string; password: string }) => void;
  logout: () => void;
  updateProfile: (data: ArrayBuffer | string) => void;
  connectSocket: () => void;
  disconnectSocket: () => void;
}

export const useAuthStore = create<AuthUserState>((set, get) => ({
  authUser: null,
  isCheckingAuth: true,
  isSigningUp: false,
  isLoginIn: false,
  socket: null,
  onlineUsers: [],

  checkAuth: async () => {
    try {
      const res = await axiosInstance.get("/auth/check");
      set({ authUser: res.data });
      get().connectSocket();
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
      get().connectSocket();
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
      get().connectSocket();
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
      get().disconnectSocket();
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

  connectSocket: () => {
    const { authUser } = get();
    if (!authUser || get().socket?.connected) return;

    const socket = io(BASE_URL, {
      withCredentials: true, // il assure que les cookies seront envoyés
    });

    socket.connect();
    set({ socket: socket });

    // eécoute pour les utilisateurs connectés
    socket.on("getOnlineUsers", (users_id) => {
      set({ onlineUsers: users_id });
    });
  },

  disconnectSocket: () => {
    if (get().socket?.connected) get().socket.disconnect();
  },
}));
