import { useState } from 'react';
import { usePetContext } from '../../context/PetContext';
import { ChatView } from './ChatView';
import { PetView } from './PetView';
import { ShopView } from './ShopView';
import { PetSelectModal } from './PetSelectModal';

export function ChatPanel() {
  const { chatOpen, activeTab, setActiveTab } = usePetContext();
  const [showPetSelect, setShowPetSelect] = useState(false);

  if (!chatOpen) return null;

  return (
    <div className="chat-panel open">
      <div className="chat-tabs">
        <div className={`chat-tab ${activeTab === 'chat' ? 'active' : ''}`} onClick={() => setActiveTab('chat')}>
          💬 Chat
        </div>
        <div className={`chat-tab ${activeTab === 'pet' ? 'active' : ''}`} onClick={() => setActiveTab('pet')}>
          🐾 Mi mascota
        </div>
        <div className={`chat-tab ${activeTab === 'shop' ? 'active' : ''}`} onClick={() => setActiveTab('shop')}>
          🛍️ Tienda
        </div>
      </div>

      {activeTab === 'chat' && <ChatView />}
      {activeTab === 'pet' && <PetView onShowPetSelect={() => setShowPetSelect(true)} />}
      {activeTab === 'shop' && <ShopView />}

      {showPetSelect && <PetSelectModal onClose={() => setShowPetSelect(false)} />}
    </div>
  );
}
