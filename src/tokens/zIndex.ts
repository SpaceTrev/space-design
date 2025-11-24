/**
 * Z-Index Tokens for Space Design System
 * 
 * Stacking context values for layered UI elements
 * 
 * @version 0.1.0
 * @example
 * ```tsx
 * import { zIndex } from '@spacetrev/design-system/tokens';
 * 
 * const Dropdown = styled.div`
 *   position: absolute;
 *   z-index: ${zIndex.dropdown};
 * `;
 * ```
 */

/**
 * Z-index scale (1000-1070)
 * 
 * Increments of 10 allow for intermediate values if needed
 * Base layer (0) is implicit for normal document flow
 */
export const zIndex = {
  /** 1000 - Dropdown menus, autocomplete suggestions */
  dropdown: 1000,
  
  /** 1020 - Sticky headers, sticky navigation */
  sticky: 1020,
  
  /** 1030 - Fixed elements (chat widgets, feedback buttons) */
  fixed: 1030,
  
  /** 1040 - Overlay backgrounds (modal backdrop, drawer overlay) */
  overlay: 1040,
  
  /** 1050 - Modal dialogs, drawers */
  modal: 1050,
  
  /** 1060 - Popovers (higher than modals for popover-in-modal) */
  popover: 1060,
  
  /** 1070 - Tooltips (always on top) */
  tooltip: 1070,
  
  /** 1080 - Toast notifications (above everything) */
  toast: 1080,
} as const;

/**
 * Semantic z-index aliases for common UI patterns
 */
export const semanticZIndex = {
  /** Dropdown menu */
  dropdown: zIndex.dropdown,
  
  /** Sticky header */
  stickyHeader: zIndex.sticky,
  
  /** Modal backdrop */
  modalBackdrop: zIndex.overlay,
  
  /** Modal content */
  modalContent: zIndex.modal,
  
  /** Drawer */
  drawer: zIndex.modal,
  
  /** Popover */
  popover: zIndex.popover,
  
  /** Tooltip */
  tooltip: zIndex.tooltip,
  
  /** Toast notification */
  toast: zIndex.toast,
  
  /** Fixed chat widget */
  chatWidget: zIndex.fixed,
} as const;

export type ZIndex = typeof zIndex;
export type ZIndexKey = keyof ZIndex;
