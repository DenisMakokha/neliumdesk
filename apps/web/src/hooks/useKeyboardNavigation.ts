import { useEffect, useCallback } from 'react';

interface UseKeyboardNavigationProps {
  items: any[];
  selectedIndex: number;
  onSelectIndex: (index: number) => void;
  onOpenItem: (item: any) => void;
  onAssignToMe?: (item: any) => void;
  onOpenStatusMenu?: (item: any) => void;
  onFocusSearch?: () => void;
  enabled?: boolean;
}

export function useKeyboardNavigation({
  items,
  selectedIndex,
  onSelectIndex,
  onOpenItem,
  onAssignToMe,
  onOpenStatusMenu,
  onFocusSearch,
  enabled = true
}: UseKeyboardNavigationProps) {
  
  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (!enabled) return;
    
    // Don't handle shortcuts when typing in inputs
    const target = e.target as HTMLElement;
    if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable) {
      // Allow '/' to focus search even from inputs
      if (e.key === '/' && target.id !== 'global-search') {
        e.preventDefault();
        onFocusSearch?.();
      }
      return;
    }

    switch (e.key) {
      case '/':
        e.preventDefault();
        onFocusSearch?.();
        break;
        
      case 'j':
      case 'ArrowDown':
        e.preventDefault();
        if (items.length > 0) {
          const nextIndex = Math.min(selectedIndex + 1, items.length - 1);
          onSelectIndex(nextIndex);
        }
        break;
        
      case 'k':
      case 'ArrowUp':
        e.preventDefault();
        if (items.length > 0) {
          const prevIndex = Math.max(selectedIndex - 1, 0);
          onSelectIndex(prevIndex);
        }
        break;
        
      case 'Enter':
        e.preventDefault();
        if (items[selectedIndex]) {
          onOpenItem(items[selectedIndex]);
        }
        break;
        
      case 'a':
        if (!e.ctrlKey && !e.metaKey) {
          e.preventDefault();
          if (items[selectedIndex] && onAssignToMe) {
            onAssignToMe(items[selectedIndex]);
          }
        }
        break;
        
      case 's':
        if (!e.ctrlKey && !e.metaKey) {
          e.preventDefault();
          if (items[selectedIndex] && onOpenStatusMenu) {
            onOpenStatusMenu(items[selectedIndex]);
          }
        }
        break;
        
      case 'Escape':
        e.preventDefault();
        // Clear selection or close modals
        break;
    }
  }, [enabled, items, selectedIndex, onSelectIndex, onOpenItem, onAssignToMe, onOpenStatusMenu, onFocusSearch]);

  useEffect(() => {
    if (enabled) {
      document.addEventListener('keydown', handleKeyDown);
      return () => document.removeEventListener('keydown', handleKeyDown);
    }
  }, [handleKeyDown, enabled]);

  // Auto-scroll selected item into view
  useEffect(() => {
    if (selectedIndex >= 0 && items.length > 0) {
      const selectedElement = document.querySelector(`[data-ticket-index="${selectedIndex}"]`);
      if (selectedElement) {
        selectedElement.scrollIntoView({ 
          behavior: 'smooth', 
          block: 'nearest' 
        });
      }
    }
  }, [selectedIndex, items.length]);
}
