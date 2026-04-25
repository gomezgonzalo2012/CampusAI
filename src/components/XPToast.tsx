import { usePetContext } from '../context/PetContext';

export function XPToast() {
  const { toasts } = usePetContext();

  if (toasts.length === 0) return null;

  return (
    <>
      {toasts.map((toast) => (
        <div key={toast.id} className="xp-toast" style={{ display: 'flex' }}>
          <span>⚡</span>
          <span>{toast.text}</span>
        </div>
      ))}
    </>
  );
}
