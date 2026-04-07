// Chatbot Page Component

import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

const ChatbotPage = () => {
    const [messages, setMessages] = useState([
        { id: 1, text: "Hi! I'm your AI career assistant. How can I help you today?", sender: 'bot' }
    ]);
    const [inputValue, setInputValue] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(scrollToBottom, [messages]);

    const handleSend = async () => {
        if (!inputValue.trim()) return;

        const userMessage = {
            id: Date.now(),
            text: inputValue,
            sender: 'user'
        };

        setMessages(prev => [...prev, userMessage]);
        setInputValue('');
        setIsTyping(true);

        try {
            const response = await fetch("http://localhost:5000/chat", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ message: inputValue })
            });

            // const data = await response.json();
            let data;
            try {
                data = await response.json();
            } catch {
                data = { reply: "Invalid response from server" };
            }

            const botMessage = {
                id: Date.now() + 1,
                text: data.reply || "No response from AI",
                sender: 'bot'
            };

            setMessages(prev => [...prev, botMessage]);

        } catch (error) {
            console.error(error);

            setMessages(prev => [
                ...prev,
                {
                    id: Date.now(),
                    text: "❌ Error connecting to AI server",
                    sender: 'bot'
                }
            ]);
        }

        setIsTyping(false);
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 pt-24 pb-12">
            <div className="max-w-4xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white rounded-2xl shadow-xl overflow-hidden"
                    style={{ height: '70vh' }}
                >
                    <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-6">
                        <h2 className="font-display font-bold text-2xl text-white">Career Assistant 🤖</h2>
                        <p className="text-white opacity-90">Ask me anything about careers, internships, or resumes</p>
                    </div>

                    <div className="h-full flex flex-col">
                        <div className="flex-1 overflow-y-auto p-6 space-y-4">
                            {messages.map((message) => (
                                <motion.div
                                    key={message.id}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                                >
                                    <div
                                        className={`max-w-[70%] rounded-2xl px-6 py-3 ${message.sender === 'user'
                                            ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white'
                                            : 'bg-gray-100 text-gray-800'
                                            }`}
                                    >
                                        {message.text}
                                    </div>
                                </motion.div>
                            ))}

                            {isTyping && (
                                <div className="flex justify-start">
                                    <div className="bg-gray-100 rounded-2xl px-6 py-3">
                                        <div className="typing-indicator">
                                            <span></span>
                                            <span></span>
                                            <span></span>
                                        </div>
                                    </div>
                                </div>
                            )}
                            <div ref={messagesEndRef} />
                        </div>

                        <div className="p-6 border-t border-gray-200">
                            <div className="flex gap-3">
                                <input
                                    type="text"
                                    value={inputValue}
                                    onChange={(e) => setInputValue(e.target.value)}
                                    onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                                    placeholder="Type your message..."
                                    className="flex-1 px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500"
                                />
                                <button
                                    onClick={handleSend}
                                    className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold rounded-xl hover:shadow-lg transition-all btn-ripple"
                                >
                                    Send
                                </button>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default ChatbotPage;