import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';

export type ActiveModal =
  | { type: 'quick-play' }
  | { type: 'info'; section: 'rules' | 'how-to-play' | 'faq' }
  | { type: 'custom'; id: string; payload?: unknown }
  | null;

interface ModalContextValue {
  activeModal: ActiveModal;
  openQuickPlayModal: () => void;
  openInfoModal: (section: 'rules' | 'how-to-play' | 'faq') => void;
  openCustomModal: (id: string, payload?: unknown) => void;
  closeModal: () => void;
}

const ModalContext = createContext<ModalContextValue | null>(null);

export function ModalProvider({ children }: { children: ReactNode }) {
  const [activeModal, setActiveModal] = useState<ActiveModal>(null);

  const openQuickPlayModal = useCallback(() => {
    setActiveModal({ type: 'quick-play' });
  }, []);

  const openInfoModal = useCallback((section: 'rules' | 'how-to-play' | 'faq') => {
    setActiveModal({ type: 'info', section });
  }, []);

  const openCustomModal = useCallback((id: string, payload?: unknown) => {
    setActiveModal({ type: 'custom', id, payload });
  }, []);

  const closeModal = useCallback(() => {
    setActiveModal(null);
  }, []);

  const value = useMemo<ModalContextValue>(
    () => ({
      activeModal,
      openQuickPlayModal,
      openInfoModal,
      openCustomModal,
      closeModal,
    }),
    [activeModal, openQuickPlayModal, openInfoModal, openCustomModal, closeModal],
  );

  return <ModalContext.Provider value={value}>{children}</ModalContext.Provider>;
}

export function useModal(): ModalContextValue {
  const ctx = useContext(ModalContext);
  if (!ctx) {
    throw new Error('useModal must be used within a ModalProvider');
  }
  return ctx;
}
