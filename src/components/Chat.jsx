import React, { useState, useEffect, useRef } from "react";

const usersData = [
  { id: 1, name: "Vincent Porter", status: "left 7 mins ago", avatar: "/avatars/1.png" },
  { id: 2, name: "Aiden Chavez", status: "online", avatar: "/avatars/2.png" },
  { id: 3, name: "Mike Thomas", status: "online", avatar: "/avatars/3.png" },
  { id: 4, name: "Christian Kelly", status: "left 10 hours ago", avatar: "/avatars/4.png" },
  { id: 5, name: "Monica Ward", status: "online", avatar: "/avatars/5.png" },
  { id: 6, name: "Dean Henry", status: "offline since Oct 28", avatar: "/avatars/6.png" },
];

export default function Chat() {
  const [activeUserId, setActiveUserId] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [messagesByUser, setMessagesByUser] = useState({
    2: [
      { from: "me", text: "Hi Aiden, how are you? How is the project coming along?", time: "10:10 AM, Today" },
      { from: "them", text: "Are we meeting today?", time: "10:12 AM, Today" },
      { from: "me", text: "Project has been already finished and I have results to show you.", time: "10:15 AM, Today" },
    ],
  });

  const activeUser = usersData.find(u => u.id === activeUserId);
  const messages = messagesByUser[activeUserId] || [];

  const scrollRef = useRef();

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages]);

  const handleSendMessage = (text) => {
    setMessagesByUser(prev => ({
      ...prev,
      [activeUserId]: [...(prev[activeUserId] || []), { from: "me", text, time: new Date().toLocaleTimeString() }],
    }));
  };

  return (
    <div style={{ display: "flex", height: "100vh", fontFamily: "Arial, sans-serif" }}>
      {/* Sidebar */}
      <div style={{ width: 250, borderRight: "1px solid #ddd", height: "100vh", overflowY: "auto", padding: 10 }}>
        <input
          placeholder="Search..."
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
          style={{ width: "100%", marginBottom: 10, padding: 6 }}
        />
        <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
          {usersData
            .filter(u => u.name.toLowerCase().includes(searchTerm.toLowerCase()))
            .map(user => (
              <li
                key={user.id}
                onClick={() => setActiveUserId(user.id)}
                style={{
                  padding: 10,
                  cursor: "pointer",
                  backgroundColor: activeUserId === user.id ? "#eee" : "transparent",
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  borderBottom: "1px solid #ddd",
                }}
              >
                <img src={user.avatar} alt="" style={{ width: 30, height: 30, borderRadius: "50%" }} />
                <div>
                  <div>{user.name}</div>
                  <small style={{ color: user.status === "online" ? "green" : "gray" }}>{user.status}</small>
                </div>
              </li>
            ))}
        </ul>
      </div>

      {/* Chat Window */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
        <div
          ref={scrollRef}
          style={{ flex: 1, padding: 20, overflowY: "auto", height: "100vh", display: "flex", flexDirection: "column" }}
        >
          <h3>{activeUser ? activeUser.name : "Select a user"}</h3>
          <div style={{ marginTop: 20, display: "flex", flexDirection: "column", gap: 10 }}>
            {messages.length === 0 && <p>No messages yet.</p>}
            {messages.map((msg, i) => (
              <div
                key={i}
                style={{
                  maxWidth: "60%",
                  alignSelf: msg.from === "me" ? "flex-end" : "flex-start",
                  backgroundColor: msg.from === "me" ? "#dcf8c6" : "#fff",
                  padding: 10,
                  borderRadius: 10,
                  boxShadow: "0 1px 1px rgba(0,0,0,0.1)",
                }}
              >
                <div>{msg.text}</div>
                <small style={{ fontSize: 10, color: "#999" }}>{msg.time}</small>
              </div>
            ))}
          </div>
        </div>

        {/* Message Input */}
        {activeUserId && (
          <MessageInput onSend={handleSendMessage} />
        )}
      </div>
    </div>
  );
}

function MessageInput({ onSend }) {
  const [text, setText] = useState("");

  const handleSend = () => {
    if (!text.trim()) return;
    onSend(text.trim());
    setText("");
  };

  return (
    <div style={{ display: "flex", padding: 10, borderTop: "1px solid #ddd" }}>
      <input
        type="text"
        placeholder="Enter text here..."
        value={text}
        onChange={e => setText(e.target.value)}
        onKeyDown={e => { if (e.key === "Enter") handleSend(); }}
        style={{ flex: 1, padding: 10 }}
      />
      <button onClick={handleSend} style={{ marginLeft: 10, padding: "0 15px" }}>Send</button>
    </div>
  );
}
