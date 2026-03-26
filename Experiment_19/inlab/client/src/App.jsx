// Experiment 19 - InLab: Real-Time Chat App
// npm install socket.io-client
import React from 'react' 
import { useState, useEffect, useRef } from 'react';
import { io } from 'socket.io-client';

const socket = io('http://localhost:5000');

export default function App() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [username, setUsername] = useState('');
  const [joined, setJoined] = useState(false);
  const [userCount, setUserCount] = useState(0);
  const [typingUser, setTypingUser] = useState('');
  const bottomRef = useRef(null);

  useEffect(() => {
    socket.on('history', setMessages);
    socket.on('message', (msg) => setMessages(prev => [...prev, msg]));
    socket.on('userCount', setUserCount);
    socket.on('typing', (user) => { setTypingUser(user); setTimeout(() => setTypingUser(''), 2000); });
    return () => socket.off();
  }, []);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);

  const join = () => { if (!username.trim()) return; socket.emit('join', username); setJoined(true); };

  const send = () => {
    if (!input.trim()) return;
    socket.emit('message', { text: input, sender: username });
    setInput('');
  };

  const handleType = (e) => { setInput(e.target.value); socket.emit('typing', username); };

  if (!joined) return (
    <div style={{ padding: '2rem', fontFamily: 'Arial', textAlign: 'center' }}>
      <h1>Experiment 19 - InLab: Chat App</h1>
      <input placeholder="Enter your username" value={username} onChange={e => setUsername(e.target.value)} onKeyDown={e => e.key === 'Enter' && join()} style={{ padding: '8px', marginRight: '8px', fontSize: '1rem' }} />
      <button onClick={join} style={{ padding: '8px 24px' }}>Join Chat</button>
    </div>
  );

  return (
    <div style={{ padding: '2rem', fontFamily: 'Arial', maxWidth: '600px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1>💬 Chat Room</h1>
        <span style={{ background: '#2ecc71', color: '#fff', padding: '4px 12px', borderRadius: '12px' }}>🟢 {userCount} online</span>
      </div>
      <div style={{ border: '1px solid #ddd', height: '400px', overflowY: 'auto', padding: '1rem', borderRadius: '8px', marginBottom: '0.5rem' }}>
        {messages.map((msg, i) => (
          <div key={i} style={{ marginBottom: '0.5rem', textAlign: msg.type === 'system' ? 'center' : msg.sender === username ? 'right' : 'left' }}>
            {msg.type === 'system' ? (
              <span style={{ color: '#aaa', fontSize: '0.85rem' }}>— {msg.text} —</span>
            ) : (
              <div style={{ display: 'inline-block', background: msg.sender === username ? '#3498db' : '#f0f0f0', color: msg.sender === username ? '#fff' : '#333', padding: '8px 14px', borderRadius: '16px', maxWidth: '70%' }}>
                {msg.sender !== username && <div style={{ fontSize: '0.75rem', fontWeight: 'bold', marginBottom: '4px' }}>{msg.sender}</div>}
                {msg.text}
              </div>
            )}
          </div>
        ))}
        <div ref={bottomRef} />
      </div>
      {typingUser && <p style={{ color: '#888', fontSize: '0.85rem', margin: '0 0 8px' }}>{typingUser} is typing...</p>}
      <div style={{ display: 'flex', gap: '8px' }}>
        <input value={input} onChange={handleType} onKeyDown={e => e.key === 'Enter' && send()} placeholder="Type a message..." style={{ flex: 1, padding: '8px' }} />
        <button onClick={send} style={{ padding: '8px 20px', background: '#3498db', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Send</button>
      </div>
    </div>
  );
}
