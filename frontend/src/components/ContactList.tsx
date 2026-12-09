import { useEffect } from "react";
import { useChatStore } from "../store/useChatStore";
import UserLoadingSkeleton from "./UserLoadingSkeleton";
import NoChatsFound from "./NoChatsFound";

function ContactList() {
  const { getAllContact, allContacts, isUsersLoading, setSelectedUser } =
    useChatStore();

  useEffect(() => {
    getAllContact();
  }, [getAllContact]);

  if (isUsersLoading) return <UserLoadingSkeleton />;
  if (allContacts.length === 0) return <NoChatsFound />;
  return (
    <>
      {allContacts.map((chat) => (
        <div
          key={chat._id}
          onClick={() => setSelectedUser(chat)}
          className="bg-cyan-500/10 p-4 rounded-lg cursor-pointer hover:bg-cyan-500/20 transition-colors"
        >
          <div className="flex items-center gap-3">
            <div className={`avater online`}>
              <div className="size-12 rounded-full">
                <img
                  src={chat.profile_pic || "/avatar.png"}
                  alt={chat.full_name}
                />
              </div>
            </div>
            <h4 className="text-slate-200 font-medium truncate">
              {chat.full_name}
            </h4>
          </div>
        </div>
      ))}
    </>
  );
}

export default ContactList;
