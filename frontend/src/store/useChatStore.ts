import { create } from "zustand";
import type { User } from "./useAuthStore";
import { axiosInstance } from "../lib/axios";
import toast from "react-hot-toast";

interface Message {
  _id: string;
  sender_id: string;
  receiver_id: string;
  text: string | null;
  image: string | null;
  createdAt: string;
  updatedAt: string;
}

interface ChatStateStore {
  allContacts: Array<User>;
  chats: Array<User>;
  messages: Array<Message>;
  activeTab: "chats" | "contacts";
  selectedUser: User | null;
  isUsersLoading: boolean;
  isMessagesLoading: boolean;
  isSoundEnabled: boolean;

  toggleSound: () => void;
  setActiveTab: (tab: "chats" | "contacts") => void;
  setSelectedUser: (data: User | null) => void;
  getAllContact: () => void;
  getMyChatPatners: () => void;
  getMessagesByUserId: (user_id: string) => void;
}

export const useChatStore = create<ChatStateStore>((set, get) => ({
  allContacts: [],
  chats: [],
  messages: [],
  activeTab: "chats",
  selectedUser: null,
  isUsersLoading: false,
  isMessagesLoading: false,
  isSoundEnabled: localStorage.getItem("isSoundEnabled") === "true",

  toggleSound: () => {
    localStorage.setItem("isSoundEnabled", (!get().isSoundEnabled).toString());
    set({ isSoundEnabled: !get().isSoundEnabled });
  },

  setActiveTab: (tab) => set({ activeTab: tab }),
  setSelectedUser: (selectedUser: User | null) => set({ selectedUser }),

  getAllContact: async () => {
    set({ isUsersLoading: true });
    try {
      const res = await axiosInstance.get("/messages/contacts");
      set({ allContacts: res.data });
    } catch (error) {
      // @ts-expect-error On ne traite pas le type des erreurs pour cette version du projet.
      toast.error(error.response.data.message);
    } finally {
      set({ isUsersLoading: false });
    }
  },
  getMyChatPatners: async () => {
    set({ isUsersLoading: true });
    try {
      const res = await axiosInstance.get("/messages/chats");
      set({ chats: res.data });
    } catch (error) {
      // @ts-expect-error On ne traite pas le type des erreurs pour cette version du projet.
      toast.error(error.response.data.message);
    } finally {
      set({ isUsersLoading: false });
    }
  },

  getMessagesByUserId: async (user_id: string) => {
    set({ isMessagesLoading: true });
    try {
      const res = await axiosInstance.get(`/mesSages/${user_id}`);
      set({ messages: res.data });
    } catch (error) {
      // @ts-expect-error On ne traite pas le type des erreurs pour cette version du projet.
      toast.error(error.response.data.message);
    } finally {
      set({ isMessagesLoading: false });
    }
  },
}));
