import { usePetContext } from '../context/PetContext';

export function ChatButton() {
  const { pet, chatOpen, setChatOpen } = usePetContext();

  return (
    <div className={`chat-btn ${chatOpen ? 'open' : ''}`} onClick={() => setChatOpen(!chatOpen)}>
      <div className="chat-btn-pet">{pet.emoji}</div>
      <div className="chat-btn-badge">Nv.{pet.level}</div>
    </div>
  );
}
