import type { ReactNode } from 'react';
import { ToastStack } from '@/components/ui/ToastStack';
import { CartProvider } from './CartContext';
import { LocaleProvider } from './LocaleContext';
import { ModalProvider } from './ModalContext';
import { RouterProvider } from './RouterContext';
import { ThemeProvider } from './ThemeContext';
import { ToastProvider } from './ToastContext';

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider>
      <LocaleProvider>
        <ToastProvider>
          <RouterProvider>
            <CartProvider>
              <ModalProvider>
                {children}
                <ToastStack />
              </ModalProvider>
            </CartProvider>
          </RouterProvider>
        </ToastProvider>
      </LocaleProvider>
    </ThemeProvider>
  );
}
