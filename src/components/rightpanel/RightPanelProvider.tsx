import { useState, type ReactNode } from 'react'
import { RightPanelContext } from '../../hooks/useRightPanel'

interface RightPanelProviderProps {
  children: ReactNode
}

export function RightPanelProvider({ children }: RightPanelProviderProps) {
  const [isOpen, setIsOpen] = useState(false)
  const toggle = () => setIsOpen(prev => !prev)

  return (
    <RightPanelContext.Provider value={{ isOpen, setIsOpen, toggle }}>
      {children}
    </RightPanelContext.Provider>
  )
}
