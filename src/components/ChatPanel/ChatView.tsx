import { useRef, useEffect } from 'react';
import { usePetContext } from '../../context/PetContext';
import { useChat } from '../../hooks/useChat';

export function ChatView() {
  const { pet } = usePetContext();
  const { messages, input, setInput, isTyping, sendMessage } = useChat();
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') sendMessage(input);
  };

  const quickReplies = [
    '¿Cómo entrego el TP1?',
    'Fechas de entrega',
    'Ayuda con ejercicio',
    'Mi progreso',
  ];

  return (
    <div className="chat-view active">
      <div className="chat-messages">
        {messages.map((msg) => (
          <div key={msg.id} className={`msg ${msg.from === 'user' ? 'user' : ''}`}>
            <div className={`msg-avatar ${msg.from === 'user' ? 'user-av' : ''}`}>
              {msg.from === 'user' ? 'JD' : pet.emoji}
            </div>
            <div>
              <div className="msg-bubble">{msg.text}</div>
              <div className="msg-time">{msg.time}</div>
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="msg">
            <div className="msg-avatar">{pet.emoji}</div>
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

      <div className="chat-quick">
        {quickReplies.map((reply) => (
          <div key={reply} className="quick-chip" onClick={() => sendMessage(reply)}>
            {reply}
          </div>
        ))}
      </div>

      <div className="chat-input-row">
        <input
          className="chat-input"
          placeholder="Preguntale algo a Firu..."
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
