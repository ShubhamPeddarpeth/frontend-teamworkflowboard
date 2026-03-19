import { useState } from 'react';

export type ToastType = 'success' | 'error';

export const useToast = () => {
  const [message, setMessage] = useState<string | null>(null);
  const [type, setType] = useState<ToastType>('success');

  const showToast = (msg: string, t: ToastType = 'success') => {
    setMessage(msg);
    setType(t);
    setTimeout(() => setMessage(null), 3000);
  };

  return { message, type, showToast };
};
