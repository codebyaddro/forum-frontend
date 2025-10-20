/* eslint-disable prettier/prettier */
import React, { useState, useEffect } from "react";
import * as Ably from "ably";

const UserChat = ({ auth }) => {
  // Use fallback if auth is undefined
  const user = auth?.user || { id: 0, name: "Guest" };

  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");
  const [ably, setAbly] = useState(null);
  const [channel, setChannel] = useState(null);

  // Initialize Ably and subscribe to channel
  useEffect(() => {
    let ablyClient;
    let userChannel;

    const initAbly = async () => {
      try {
        // Fetch Ably auth token from backend
        const response = await fetch("/ably/auth", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "X-CSRF-TOKEN":
              document
                .querySelector('meta[name="csrf-token"]')
                ?.getAttribute("content") || "",
          },
        });

        const tokenRequest = await response.json();

        // Initialize Ably
        ablyClient = new Ably.Realtime({ authUrl: "/ably/auth" });
        setAbly(ablyClient);

        // Get user-specific channel
        userChannel = ablyClient.channels.get(`chat:user_${user.id}`);
        setChannel(userChannel);

        // Subscribe to messages
        userChannel.subscribe("message", (msg) => {
          setMessages((prev) => [...prev, msg.data]);
        });

        // Load previous messages
        loadMessages();
      } catch (error) {
        console.error("Ably init failed:", error);
      }
    };

    initAbly();

    return () => {
      if (userChannel) userChannel.unsubscribe();
      if (ablyClient) ablyClient.close();
    };
  }, [user.id]);

  const loadMessages = async () => {
    try {
      const res = await fetch(`/chat/messages/${user.id}`);
      const data = await res.json();
      setMessages(data);
    } catch (err) {
      console.error("Failed to load messages:", err);
    }
  };

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!newMessage.trim() || !channel) return;

    const messageData = {
      sender_id: user.id,
      receiver_id: 1, // Admin ID
      message: newMessage,
      sender_name: user.name,
      timestamp: new Date().toISOString(),
    };

    // Publish message to Ably
    channel.publish("message", messageData);

    // Save message to backend
    try {
      await fetch("/chat/send", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-CSRF-TOKEN":
            document
              .querySelector('meta[name="csrf-token"]')
              ?.getAttribute("content") || "",
        },
        body: JSON.stringify({
          message: newMessage,
          receiver_id: 1,
        }),
      });
    } catch (err) {
      console.error("Failed to save message:", err);
    }

    setNewMessage("");
  };

  return (
    <div className="flex flex-col h-[50vh] p-4 bg-gray-100">
      <div className="flex-1 overflow-y-auto mb-4 p-2 bg-white rounded shadow flex flex-col gap-2">
        {messages.length === 0 && (
          <div className="text-center text-gray-500 mt-4">
            No messages yet.
          </div>
        )}
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`p-2 rounded-md max-w-xs ${
              msg.sender_id === user.id
                ? "bg-blue-100 self-end text-right ml-auto"
                : "bg-gray-200 text-left"
            }`}
          >
            <div className="text-sm font-semibold">{msg.sender_name}</div>
            <div>{msg.message}</div>
            <div className="text-xs text-gray-500">
              {new Date(msg.timestamp).toLocaleTimeString()}
            </div>
          </div>
        ))}
      </div>

      <form
        onSubmit={sendMessage}
        className="flex items-center bg-white rounded shadow p-2"
      >
        <input
          type="text"
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          placeholder="Type your message..."
          className="flex-1 px-3 py-2 border rounded-md outline-none focus:ring-2 focus:ring-blue-400"
        />
        <button
          type="submit"
          className="ml-2 px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
        >
          Send
        </button>
      </form>
    </div>
  );
};

export default UserChat;
