import { createContext, useContext } from 'react'

interface RightPanelContextType {
  isOpen: boolean
  setIsOpen: (open: boolean) => void
  toggle: () => void
}

export const RightPanelContext = createContext<RightPanelContextType | undefined>(undefined)

export function useRightPanel() {
  const context = useContext(RightPanelContext)
  if (!context) {
    throw new Error('useRightPanel must be used within RightPanelProvider')
  }
  return context
}
