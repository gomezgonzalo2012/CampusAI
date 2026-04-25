import { useState, useCallback } from 'react';
import { usePetContext } from '../context/PetContext';
import type { Message } from '../types';

export function useChat() {
  const { pet, awardXP } = usePetContext();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: '¡Hola Judith! Soy Firu, tu asistente del campus. ¿En qué te puedo ayudar hoy? 🐾',
      from: 'bot',
      time: 'ahora',
    },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const sendMessage = useCallback(async (text: string) => {
    if (!text.trim() || isTyping) return;

    const now = new Date().toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit' });
    const userMsg: Message = { id: Date.now().toString(), text: text.trim(), from: 'user', time: now };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);
    awardXP(10, '¡Pregunta a la IA!');

    try {
      const apiKey = import.meta.env.VITE_ANTHROPIC_KEY;
      const res = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': apiKey,
          'anthropic-version': '2023-06-01',
        },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 1000,
          system: `Sos ${pet.name}, un asistente de campus virtual universitario con personalidad de ${pet.type === 'dog' ? 'perro leal y entusiasta' : 'gato curioso e inteligente'}. Ayudás a estudiantes con dudas académicas de forma amigable, clara y breve. Usás emojis con moderación. El campus es UNPSJB, materia Algorítmica y Programación II. Respondé siempre en español, de forma concisa (máx 3 párrafos).`,
          messages: [{ role: 'user', content: text }],
        }),
      });

      const data = await res.json();
      const reply = data.content && data.content[0] ? data.content[0].text : 'Ups, no pude conectarme. Intentá de nuevo 🐾';
      const botMsg: Message = { id: (Date.now() + 1).toString(), text: reply, from: 'bot', time: now };
      setMessages(prev => [...prev, botMsg]);
    } catch {
      const botMsg: Message = {
        id: (Date.now() + 1).toString(),
        text: 'Parece que no tengo conexión ahora. ¡Probá en un momento! 🐾',
        from: 'bot',
        time: now,
      };
      setMessages(prev => [...prev, botMsg]);
    }
    setIsTyping(false);
  }, [isTyping, pet, awardXP]);

  return {
    messages,
    input,
    setInput,
    isTyping,
    sendMessage,
  };
}
