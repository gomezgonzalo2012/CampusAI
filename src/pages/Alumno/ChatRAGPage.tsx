import { useState, useRef, useEffect } from 'react';
import { getRAGResponse } from '../../data/ragEngine';

interface Message {
  id: string;
  text: string;
  from: 'user' | 'bot';
  time: string;
}

const quickReplies = [
  '¿Qué son punteros?',
  '¿Cómo funciona hashing?',
  '¿Qué es SQL?',
  'Resumen de complejidad',
];

export function ChatRAGPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: '¡Hola! Soy tu asistente de estudio. Preguntame sobre el material de la materia y te ayudaré.',
      from: 'bot',
      time: 'ahora',
    },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const sendMessage = (text: string) => {
    if (!text.trim()) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      text: text.trim(),
      from: 'user',
      time: 'ahora',
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const response = getRAGResponse(text);
      const botMsg: Message = {
        id: (Date.now() + 1).toString(),
        text: response,
        from: 'bot',
        time: 'ahora',
      };
      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 800);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') sendMessage(input);
  };

  return (
    <div className="chat-rag-page">
      <div className="chat-rag-header">
        <h1>Chat RAG</h1>
        <p>Asistente basado en el material del curso</p>
      </div>

      <div className="chat-messages">
        {messages.map((msg) => (
          <div key={msg.id} className={`msg ${msg.from === 'user' ? 'user' : ''}`}>
            <div className={`msg-avatar ${msg.from === 'user' ? 'user-av' : ''}`}>
              {msg.from === 'user' ? 'JD' : '🤖'}
            </div>
            <div>
              <div className="msg-bubble">{msg.text}</div>
              <div className="msg-time">{msg.time}</div>
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="msg">
            <div className="msg-avatar">🤖</div>
            <div>
              <div className="msg-bubble">
                <span className="typing-dot"></span>
                <span className="typing-dot"></span>
                <span className="typing-dot"></span>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="quick-chips">
        {quickReplies.map((reply) => (
          <button key={reply} className="quick-chip" onClick={() => sendMessage(reply)}>
            {reply}
          </button>
        ))}
      </div>

      <div className="chat-input-row">
        <input
          className="chat-input"
          placeholder="Preguntale algo al asistente..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <button className="chat-send" onClick={() => sendMessage(input)}>
          ➤
        </button>
      </div>
    </div>
  );
}