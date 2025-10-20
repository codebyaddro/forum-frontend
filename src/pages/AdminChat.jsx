/* eslint-disable prettier/prettier */
    import React, { useState, useEffect, useRef } from 'react';
    import axios from 'axios';
    import * as Ably from 'ably';

    const API_URL = 'http://192.168.0.102:8000/api';

    const adminUser = { id: 1, name: 'Admin', is_admin: true };

    const AdminChat = () => {
    const [users, setUsers] = useState([]);
    const [selectedUser, setSelectedUser] = useState(null);
    const [messages, setMessages] = useState([]);
    const [newMessage, setNewMessage] = useState('');
    const [ablyClient, setAblyClient] = useState(null);
    const [currentUser, setCurrentUser] = useState(null);
    const messagesEndRef = useRef(null);

    // Load current user (simulating auth)
    useEffect(() => {
        // Simulate getting current user from localStorage or context
        const userData = localStorage.getItem('currentUser');
        if (userData) {
        setCurrentUser(JSON.parse(userData));
        } else {
        // Fallback to admin user if no user data found
        setCurrentUser(adminUser);
        }
    }, []);

    // Load users on mount
    useEffect(() => {
        axios
        .get(`${API_URL}/users`)
        .then((res) => setUsers(res.data))
        .catch((err) => console.error('Error fetching users:', err));
    }, []);

    // Initialize Ably client on mount
    useEffect(() => {
        const client = new Ably.Realtime({
        authCallback: async (tokenParams, callback) => {
            try {
            const res = await axios.post(`${API_URL}/ably/auth`, { user_id: adminUser.id });
            callback(null, res.data);
            } catch (err) {
            callback(err, null);
            }
        },
        });

        setAblyClient(client);

        return () => {
        client.close();
        };
    }, []);

    // Load messages and subscribe when selectedUser or ablyClient changes
    useEffect(() => {
        if (!selectedUser || !ablyClient) return;

        // Load historical messages
        axios
        .get(`${API_URL}/chat/messages/${selectedUser.id}`, {
            params: { current_user_id: adminUser.id },
        })
        .then((res) => setMessages(res.data))
        .catch((err) => console.error('Error fetching messages:', err));

        // Subscribe to admin channel for realtime messages
        const channel = ablyClient.channels.get(`chat:user_${adminUser.id}`);

        const handleMessage = (msg) => {
        if (msg.data.sender_id === selectedUser.id) {
            setMessages((prev) => {
            // Avoid duplicates by comparing timestamp + message text
            const exists = prev.some(
                (m) =>
                m.timestamp === msg.data.timestamp &&
                m.sender_id === msg.data.sender_id &&
                m.message === msg.data.message
            );
            if (exists) return prev;
            return [...prev, msg.data];
            });
        }
        };

        channel.subscribe('message', handleMessage);

        return () => {
        channel.unsubscribe('message', handleMessage);
        };
    }, [selectedUser, ablyClient]);

    // Send message with optimistic update
    const sendMessage = async (e) => {
        e.preventDefault();
        if (!newMessage.trim() || !selectedUser) return;

        const messageToSend = {
        sender_id: adminUser.id,
        receiver_id: selectedUser.id,
        message: newMessage.trim(),
        sender_name: adminUser.name,
        timestamp: new Date().toISOString(),
        };

        try {
        await axios.post(`${API_URL}/chat/send`, messageToSend);
        setMessages((prev) => [...prev, messageToSend]);
        setNewMessage('');
        } catch (err) {
        console.error('Error sending message:', err);
        }
    };

    // Scroll to bottom whenever messages change
    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <div className="min-h-screen bg-gray-50">
        {/* Simple Header */}
        <header className="bg-white shadow-sm border-b border-gray-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center py-4">
                <div>
                <h1 className="text-2xl font-bold text-gray-900">Chat Application</h1>
                <p className="text-sm text-gray-500">Admin Messaging System</p>
                </div>
                <div className="flex items-center space-x-4">
                <span className="text-sm text-gray-600">
                    Welcome, {currentUser?.name || 'Admin'}
                </span>
                <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white text-sm font-medium">
                    {currentUser?.name?.charAt(0) || 'A'}
                </div>
                </div>
            </div>
            </div>
        </header>

        <div className="flex h-[90vh] bg-gray-50">
            {/* Sidebar - Users List */}
            <div className="w-80 border-r border-gray-200 bg-white overflow-y-auto">
            <div className="p-4 border-b border-gray-200">
                <h3 className="text-lg font-semibold text-gray-800">Chats</h3>
            </div>
            {users.length === 0 && (
                <div className="p-4 text-gray-500 text-center">No users found</div>
            )}
            <div className="divide-y divide-gray-100">
                {users.map((user) => (
                <div
                    key={user.id}
                    className={`flex items-center p-4 hover:bg-gray-50 cursor-pointer transition-colors ${
                    selectedUser?.id === user.id ? 'bg-blue-50' : ''
                    }`}
                    onClick={() => setSelectedUser(user)}
                >
                    <div className="flex-shrink-0">
                    <img
                        className="h-10 w-10 rounded-full object-cover"
                        src="https://static.vecteezy.com/system/resources/previews/024/183/513/non_2x/male-avatar-portrait-of-a-young-brunette-male-illustration-of-male-character-in-modern-color-style-vector.jpg"
                        alt="User avatar"
                    />
                    </div>
                    <div className="ml-3">
                    <p className="text-sm font-medium text-gray-900">
                        {user.first_name} {user.last_name}
                    </p>
                    <p className="text-xs text-gray-500">Online</p>
                    </div>
                </div>
                ))}
            </div>
            </div>

            {/* Main Chat Area */}
            <div className="flex-1 flex flex-col">
            {selectedUser ? (
                <>
                {/* Chat Header */}
                <div className="p-4 border-b border-gray-200 bg-white flex items-center">
                    <div className="flex-shrink-0">
                    <img
                        className="h-10 w-10 rounded-full object-cover"
                        src="https://static.vecteezy.com/system/resources/previews/024/183/513/non_2x/male-avatar-portrait-of-a-young-brunette-male-illustration-of-male-character-in-modern-color-style-vector.jpg"
                        alt="User avatar"
                    />
                    </div>
                    <div className="ml-3">
                    <h2 className="text-lg font-semibold text-gray-900">
                        {selectedUser.first_name} {selectedUser.last_name}
                    </h2>
                    <p className="text-xs text-gray-500">Active now</p>
                    </div>
                </div>

                {/* Messages Area */}
                <div className="flex-1 overflow-y-auto p-4 bg-gray-100 space-y-4">
                    {messages.map((msg, i) => {
                    const isMe = msg.sender_id === (currentUser?.id || adminUser.id);
                    const showAvatar = true;
                    const isLastMessage = i === messages.length - 1;

                    return (
                        <div
                        key={msg.id || i}
                        className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}
                        ref={isLastMessage ? messagesEndRef : null}
                        >
                        <div className={`flex max-w-xs lg:max-w-md ${isMe ? 'flex-row-reverse' : ''}`}>
                            {showAvatar && (
                            <div className={`flex-shrink-0 ${isMe ? 'ml-3' : 'mr-3'}`}>
                                <img
                                src={
                                    isMe
                                    ? 'https://cdn-icons-png.flaticon.com/128/3177/3177440.png'
                                    : 'https://static.vecteezy.com/system/resources/previews/024/183/513/non_2x/male-avatar-portrait-of-a-young-brunette-male-illustration-of-male-character-in-modern-color-style-vector.jpg'
                                }
                                alt={isMe ? 'You' : 'Admin'}
                                className="w-8 h-8 rounded-full object-cover border-2 border-white shadow"
                                />
                            </div>
                            )}
                            {!showAvatar && <div className={`w-8 ${isMe ? 'ml-3' : 'mr-3'}`}></div>}

                            <div
                            className={`px-3 py-2 rounded-lg ${
                                isMe
                                ? 'bg-blue-500 text-white rounded-br-none'
                                : 'bg-white text-gray-800 rounded-bl-none shadow-sm border border-gray-200'
                            }`}
                            >
                            <p className="text-sm">{msg.message}</p>
                            <div className="flex items-center justify-end mt-1 space-x-1">
                                {isMe && (
                                <span className="text-xs">
                                    <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="h-3 w-3 text-blue-200"
                                    viewBox="0 0 20 20"
                                    fill="currentColor"
                                    >
                                    <path
                                        fillRule="evenodd"
                                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                        clipRule="evenodd"
                                    />
                                    </svg>
                                </span>
                                )}
                            </div>
                            </div>
                        </div>
                        </div>
                    );
                    })}
                </div>

                {/* Message Input */}
                <div className="p-4 border-t border-gray-200 bg-white">
                    <form onSubmit={sendMessage} className="flex space-x-2">
                    <input
                        type="text"
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                        placeholder="Type a message..."
                        className="flex-1 px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                    <button
                        type="submit"
                        disabled={!newMessage.trim()}
                        className="px-4 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                        <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-5 w-5"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                        >
                        <path
                            fillRule="evenodd"
                            d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
                            clipRule="evenodd"
                        />
                        </svg>
                    </button>
                    </form>
                </div>
                </>
            ) : (
                <div className="flex-1 flex items-center justify-center bg-gray-100">
                <div className="text-center p-6 max-w-md">
                    <svg
                    className="mx-auto h-12 w-12 text-gray-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1}
                        d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                    />
                    </svg>
                    <h3 className="mt-2 text-lg font-medium text-gray-900">
                    Select a user to chat
                    </h3>
                    <p className="mt-1 text-gray-500">
                    Choose a contact from the sidebar to start messaging
                    </p>
                </div>
                </div>
            )}
            </div>
        </div>
        </div>
    );
    };

    export default AdminChat;