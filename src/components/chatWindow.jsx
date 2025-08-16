import { useEffect, useState } from "react";
import axios from "axios";
import MessageBubble from "./MessageBubble";
import Background from "./Background"; 

const USER_ID = "manish123";

export default function ChatWindow() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  // ✅ Load history on first render
  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const res = await axios.post("http://localhost:5000/api/history", {
          userId: USER_ID,
        });
        setMessages(res.data.history || []);
      } catch (err) {
        console.error("History Load Error:", err.message);
      }
    };

    fetchHistory();
  }, []);

  // ✅ Send new message
  const sendMessage = async () => {
    if (!input.trim()) return;

    const newUserMsg = { text: input, isUser: true };
    setMessages((prev) => [...prev, newUserMsg]);
    setInput("");
    setLoading(true);

    try {
      const res = await axios.post("http://localhost:5000/api/chat", {
        userId: USER_ID,
        message: input,
      });

      const botReply = res.data.reply;
      setMessages((prev) => [...prev, { text: botReply, isUser: false }]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { text: "Bot is unavailable.", isUser: false },
      ]);
    } finally {
      setLoading(false);
    }
  };

  // ✅ Reset chat
  const resetChat = async () => {
    try {
      await axios.post("http://localhost:5000/api/reset", {
        userId: USER_ID,
      });
      setMessages([]);
    } catch (err) {
      console.error("Reset error:", err.message);
    }
  };

    return (
    <div className="relative h-screen max-w-md mx-auto flex flex-col shadow-xl rounded-md overflow-hidden">
      <Background />

      {/* Chat header */}
      <div className="p-4 bg-white/70 backdrop-blur-sm border-b text-blue-700 font-semibold flex justify-between">
        <h1>Gemini Chatbot</h1>
        <button
          onClick={resetChat}
          className="text-sm bg-blue-100 hover:bg-blue-200 text-blue-600 px-2 py-1 rounded"
        >
          Reset
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 p-4 overflow-y-auto space-y-2 bg-white/60 backdrop-blur-sm">
        {messages.map((msg, idx) => (
          <MessageBubble key={idx} text={msg.text} isUser={msg.isUser} />
        ))}
        {loading && (
          <div className="text-sm text-gray-500 animate-pulse">Bot is typing...</div>
        )}
      </div>

      {/* Input */}
      <div className="p-4 border-t bg-white/70 backdrop-blur-sm flex gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          className="flex-1 px-4 py-2 rounded border outline-blue-400"
          placeholder="Ask something..."
        />
        <button
          onClick={sendMessage}
          disabled={loading}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Send
        </button>
      </div>
    </div>
  );
}
