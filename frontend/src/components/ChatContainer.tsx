import { useEffect } from "react";
import { useChatStore } from "../store/useChatStore";
import ChatHeader from "./ChatHeader";

function ChatContainer() {
  const { selectedUser, getMessagesByUserId } = useChatStore();

  useEffect(() => {
    if (!selectedUser) return;
    getMessagesByUserId(selectedUser?._id);
  }, [selectedUser, getMessagesByUserId]);

  return (
    <>
      <ChatHeader />
    </>
  );
}

export default ChatContainer;
