import { usePetContext } from '../../context/PetContext';
import { useShop } from '../../hooks/useShop';

export function ShopView() {
  const { shopItems, coins } = useShop();
  const { buyItem, equipItem } = usePetContext();

  return (
    <div className="chat-view active">
      <div className="shop-view">
        <div className="shop-coins">
          🪙 <span>{coins}</span> XP disponibles
        </div>
        <div style={{ fontSize: '11px', fontWeight: '700', color: '#888', marginBottom: '8px', letterSpacing: '0.5px', textTransform: 'uppercase' }}>
          Cosméticos para tu mascota
        </div>
        <div className="shop-grid">
          {shopItems.map((item) => (
            <div
              key={item.id}
              className={`shop-item ${item.equipped ? 'equipped' : ''}`}
              onClick={() => item.owned ? equipItem(item.id) : buyItem(item.id)}
            >
              <div className="shop-item-emoji">{item.emoji}</div>
              <div className="shop-item-name">{item.name}</div>
              <div className={`shop-item-price ${item.owned ? 'owned' : ''}`}>
                {item.equipped ? 'Equipado' : item.owned ? 'Comprado' : `${item.price} XP`}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
