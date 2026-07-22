/**
 * ScanContext — Global state for the ScanDrawer.
 * Any component can call openScan() to open the drawer from anywhere on the page.
 * Optionally pass a prefill { email, url } so the inline contact forms can hand off
 * the values they already collected from the visitor.
 */
import { createContext, useContext, useState, ReactNode } from 'react';

export interface ScanPrefill {
  email?: string;
  url?: string;
  name?: string;
  business?: string;
  phone?: string;
}

interface ScanContextValue {
  isOpen: boolean;
  prefill: ScanPrefill;
  openScan: (prefill?: ScanPrefill) => void;
  closeScan: () => void;
  consumePrefill: () => ScanPrefill;
}

const ScanContext = createContext<ScanContextValue>({
  isOpen: false,
  prefill: {},
  openScan: () => {},
  closeScan: () => {},
  consumePrefill: () => ({}),
});

export function ScanProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [prefill, setPrefill] = useState<ScanPrefill>({});

  return (
    <ScanContext.Provider value={{
      isOpen,
      prefill,
      openScan: (next?: ScanPrefill) => {
        if (next) setPrefill(next);
        setIsOpen(true);
      },
      closeScan: () => setIsOpen(false),
      consumePrefill: () => {
        const snapshot = prefill;
        setPrefill({});
        return snapshot;
      },
    }}>
      {children}
    </ScanContext.Provider>
  );
}

export function useScan() {
  return useContext(ScanContext);
}
