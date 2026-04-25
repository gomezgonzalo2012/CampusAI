import { useCallback } from 'react';
import { usePetContext } from '../context/PetContext';

export function usePet() {
  const { pet, setPetType, setPetName, awardXP, coins } = usePetContext();

  const petData = {
    dog: { emoji: '🐶', name: 'Firu', moods: ['😊 Feliz', '🐾 Listo para aprender', '🐶 ¡Vamos!'] },
    cat: { emoji: '🐱', name: 'Mishi', moods: ['😸 Curioso', '🐱 Observando', '✨ Pensativo'] },
  };

  const getMood = useCallback(() => {
    const moods = petData[pet.type].moods;
    return moods[Math.floor(Math.random() * moods.length)];
  }, [pet.type]);

  return {
    pet,
    petData,
    getMood,
    setPetType,
    setPetName,
    awardXP,
    coins,
  };
}
