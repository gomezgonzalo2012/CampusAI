import { usePetContext } from '../context/PetContext';

export function useShop() {
  const { shopItems, coins, buyItem, equipItem } = usePetContext();

  return {
    shopItems,
    coins,
    buyItem,
    equipItem,
  };
}
