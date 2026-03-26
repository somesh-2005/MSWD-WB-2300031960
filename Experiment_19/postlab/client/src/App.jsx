// Experiment 19 - PostLab: Multi-Room Chat
// npm install socket.io-client
import React from 'react' 
import { useState, useEffect, useRef } from 'react';
import { io } from 'socket.io-client';

const socket = io('http://localhost:5000');
const ROOMS = ['General', 'Tech Talk', 'Random', 'Help'];

export default function App() {
  const [username, setUsername] = useState('');
  const [room, setRoom] = useState('General');
  const [joined, setJoined] = useState(false);
  const [messages, setMessages] = useState([]);
  const [users, setUsers] = useState([]);
  const [input, setInput] = useState('');
  const bottomRef = useRef(null);

  useEffect(() => {
    socket.on('roomMessage', (msg) => setMessages(prev => [...prev, msg]));
    socket.on('roomUsers', setUsers);
    return () => { socket.off('roomMessage'); socket.off('roomUsers'); };
  }, []);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);

  const join = () => { socket.emit('joinRoom', { username, room }); setJoined(true); setMessages([]); };

  const send = () => {
    if (!input.trim()) return;
    socket.emit('roomMessage', { text: input, sender: username, room });
    setInput('');
  };

  if (!joined) return (
    <div style={{ padding: '2rem', fontFamily: 'Arial', maxWidth: '400px' }}>
      <h1>Experiment 19 - PostLab: Room Chat</h1>
      <input placeholder="Username" value={username} onChange={e => setUsername(e.target.value)} style={{ display: 'block', width: '100%', padding: '8px', marginBottom: '8px' }} />
      <select value={room} onChange={e => setRoom(e.target.value)} style={{ display: 'block', width: '100%', padding: '8px', marginBottom: '8px' }}>
        {ROOMS.map(r => <option key={r}>{r}</option>)}
      </select>
      <button onClick={join} style={{ width: '100%', padding: '10px', background: '#3498db', color: '#fff', border: 'none', cursor: 'pointer' }}>Join Room</button>
    </div>
  );

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 3fr', height: '100vh', fontFamily: 'Arial' }}>
      <div style={{ borderRight: '1px solid #eee', padding: '1rem' }}>
        <h3>#{room}</h3>
        <h4>Users ({users.length})</h4>
        {users.map((u, i) => <div key={i} style={{ padding: '4px', color: u === username ? '#3498db' : '#333' }}>🟢 {u}</div>)}
        <hr />
        <button onClick={() => setJoined(false)} style={{ width: '100%', marginTop: '1rem', color: 'red', border: '1px solid red', background: '#fff', padding: '6px', cursor: 'pointer' }}>Leave Room</button>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', padding: '1rem' }}>
        <div style={{ flex: 1, overflowY: 'auto', marginBottom: '1rem' }}>
          {messages.map((msg, i) => (
            <div key={i} style={{ marginBottom: '0.5rem', textAlign: msg.type === 'system' ? 'center' : msg.sender === username ? 'right' : 'left' }}>
              {msg.type === 'system' ? (
                <span style={{ color: '#aaa', fontSize: '0.85rem' }}>— {msg.text} —</span>
              ) : (
                <div style={{ display: 'inline-block', background: msg.sender === username ? '#3498db' : '#f0f0f0', color: msg.sender === username ? '#fff' : '#333', padding: '8px 14px', borderRadius: '16px', maxWidth: '70%' }}>
                  {msg.sender !== username && <div style={{ fontSize: '0.75rem', fontWeight: 'bold' }}>{msg.sender}</div>}
                  {msg.text}
                </div>
              )}
            </div>
          ))}
          <div ref={bottomRef} />
        </div>
        <div style={{ display: 'flex', gap: '8px' }}>
          <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && send()} placeholder={`Message #${room}...`} style={{ flex: 1, padding: '8px' }} />
          <button onClick={send} style={{ padding: '8px 20px', background: '#3498db', color: '#fff', border: 'none', cursor: 'pointer' }}>Send</button>
        </div>
      </div>
    </div>
  );
}
