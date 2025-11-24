'use client';

import React, { useEffect, useState } from 'react';
import styled from '@emotion/styled';
import { keyframes } from '@emotion/react';
import type { Theme } from '../../theme/types';
import { Icon } from '../../icons/Icon';
import { X } from 'lucide-react';

// ============================================================================
// Types
// ============================================================================

export type DrawerPosition = 'left' | 'right' | 'top' | 'bottom';
export type DrawerSize = 'sm' | 'md' | 'lg' | 'full';

export interface DrawerProps {
  /** Whether the drawer is open */
  open: boolean;
  
  /** Callback fired when the drawer requests to be closed */
  onClose: () => void;
  
  /** Position of the drawer */
  position?: DrawerPosition;
  
  /** Drawer size */
  size?: DrawerSize;
  
  /** Drawer title */
  title?: string;
  
  /** Drawer content */
  children: React.ReactNode;
  
  /** Footer content (typically action buttons) */
  footer?: React.ReactNode;
  
  /** Whether to show the close button in header */
  showCloseButton?: boolean;
  
  /** Whether clicking the backdrop closes the drawer */
  closeOnBackdropClick?: boolean;
  
  /** Whether pressing Escape closes the drawer */
  closeOnEscape?: boolean;
  
  /** Disable body scroll when drawer is open */
  lockScroll?: boolean;
}

// ============================================================================
// Animations
// ============================================================================

const fadeIn = keyframes`
  from { opacity: 0; }
  to { opacity: 1; }
`;

const fadeOut = keyframes`
  from { opacity: 1; }
  to { opacity: 0; }
`;

const slideInLeft = keyframes`
  from { transform: translateX(-100%); }
  to { transform: translateX(0); }
`;

const slideOutLeft = keyframes`
  from { transform: translateX(0); }
  to { transform: translateX(-100%); }
`;

const slideInRight = keyframes`
  from { transform: translateX(100%); }
  to { transform: translateX(0); }
`;

const slideOutRight = keyframes`
  from { transform: translateX(0); }
  to { transform: translateX(100%); }
`;

const slideInTop = keyframes`
  from { transform: translateY(-100%); }
  to { transform: translateY(0); }
`;

const slideOutTop = keyframes`
  from { transform: translateY(0); }
  to { transform: translateY(-100%); }
`;

const slideInBottom = keyframes`
  from { transform: translateY(100%); }
  to { transform: translateY(0); }
`;

const slideOutBottom = keyframes`
  from { transform: translateY(0); }
  to { transform: translateY(100%); }
`;

// ============================================================================
// Styled Components
// ============================================================================

const Backdrop = styled.div<{ $closing?: boolean }>`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: ${({ theme }) => `${theme.palette.neutral[950]}cc`};
  z-index: ${({ theme }) => theme.zIndex.modal};
  animation: ${({ $closing }) => ($closing ? fadeOut : fadeIn)}
    ${({ theme }) => theme.motion.duration.base}ms
    ${({ theme }) => theme.motion.easing.easeInOut};
`;

const DrawerContainer = styled.div<{
  $position: DrawerPosition;
  $size: DrawerSize;
  $closing?: boolean;
}>`
  position: fixed;
  background: ${({ theme }) => theme.palette.neutral[50]};
  box-shadow: ${({ theme }) => theme.shadows['2xl']};
  z-index: ${({ theme }) => theme.zIndex.modal + 1};
  display: flex;
  flex-direction: column;
  
  /* Position */
  ${({ $position }) => {
    switch ($position) {
      case 'left':
        return `
          top: 0;
          left: 0;
          bottom: 0;
        `;
      case 'right':
        return `
          top: 0;
          right: 0;
          bottom: 0;
        `;
      case 'top':
        return `
          top: 0;
          left: 0;
          right: 0;
        `;
      case 'bottom':
        return `
          bottom: 0;
          left: 0;
          right: 0;
        `;
    }
  }}
  
  /* Size */
  ${({ $position, $size }) => {
    const isHorizontal = $position === 'left' || $position === 'right';
    
    switch ($size) {
      case 'sm':
        return isHorizontal ? 'width: 320px;' : 'height: 30vh;';
      case 'md':
        return isHorizontal ? 'width: 480px;' : 'height: 50vh;';
      case 'lg':
        return isHorizontal ? 'width: 640px;' : 'height: 70vh;';
      case 'full':
        return isHorizontal ? 'width: 100vw;' : 'height: 100vh;';
      default:
        return isHorizontal ? 'width: 480px;' : 'height: 50vh;';
    }
  }}
  
  /* Animation */
  ${({ theme, $position, $closing }) => {
    const getAnimation = () => {
      switch ($position) {
        case 'left':
          return $closing ? slideOutLeft : slideInLeft;
        case 'right':
          return $closing ? slideOutRight : slideInRight;
        case 'top':
          return $closing ? slideOutTop : slideInTop;
        case 'bottom':
          return $closing ? slideOutBottom : slideInBottom;
      }
    };
    
    return `
      animation: ${getAnimation()} ${theme.motion.duration.base}ms ${theme.motion.easing.easeInOut};
    `;
  }}
`;

const DrawerHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: ${({ theme }) => `${theme.spacing.lg} ${theme.spacing.xl}`};
  border-bottom: 1px solid ${({ theme }) => theme.palette.neutral[200]};
  flex-shrink: 0;
`;

const DrawerTitle = styled.h2`
  margin: 0;
  font-size: ${({ theme }) => theme.typography.fontSize.xl};
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
  color: ${({ theme }) => theme.palette.neutral[900]};
`;

const CloseButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  padding: 0;
  background: transparent;
  border: none;
  border-radius: ${({ theme }) => theme.radius.sm};
  color: ${({ theme }) => theme.palette.neutral[600]};
  cursor: pointer;
  transition: all ${({ theme }) => theme.motion.duration.fast}
    ${({ theme }) => theme.motion.easing.easeInOut};
  
  &:hover {
    background: ${({ theme }) => theme.palette.neutral[100]};
    color: ${({ theme }) => theme.palette.neutral[900]};
  }
  
  &:active {
    background: ${({ theme }) => theme.palette.neutral[200]};
  }
  
  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.palette.primary[500]};
    outline-offset: 2px;
  }
`;

const DrawerBody = styled.div`
  flex: 1;
  padding: ${({ theme }) => theme.spacing.xl};
  overflow-y: auto;
  color: ${({ theme }) => theme.palette.neutral[800]};
  
  /* Custom scrollbar */
  &::-webkit-scrollbar {
    width: 8px;
  }
  
  &::-webkit-scrollbar-track {
    background: ${({ theme }) => theme.palette.neutral[100]};
  }
  
  &::-webkit-scrollbar-thumb {
    background: ${({ theme }) => theme.palette.neutral[300]};
    border-radius: ${({ theme }) => theme.radius.full};
    
    &:hover {
      background: ${({ theme }) => theme.palette.neutral[400]};
    }
  }
`;

const DrawerFooter = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: ${({ theme }) => theme.spacing.sm};
  padding: ${({ theme }) => `${theme.spacing.lg} ${theme.spacing.xl}`};
  border-top: 1px solid ${({ theme }) => theme.palette.neutral[200]};
  flex-shrink: 0;
`;

// ============================================================================
// Component
// ============================================================================

export const Drawer: React.FC<DrawerProps> = ({
  open,
  onClose,
  position = 'right',
  size = 'md',
  title,
  children,
  footer,
  showCloseButton = true,
  closeOnBackdropClick = true,
  closeOnEscape = true,
  lockScroll = true,
}) => {
  const [closing, setClosing] = useState(false);

  // Handle close animation
  const handleClose = () => {
    setClosing(true);
    setTimeout(() => {
      onClose();
      setClosing(false);
    }, 200);
  };

  // Handle Escape key
  useEffect(() => {
    if (!open || !closeOnEscape) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        handleClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [open, closeOnEscape]);

  // Handle scroll lock
  useEffect(() => {
    if (!open || !lockScroll) return;

    const originalStyle = window.getComputedStyle(document.body).overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = originalStyle;
    };
  }, [open, lockScroll]);

  if (!open && !closing) return null;

  return (
    <>
      <Backdrop
        $closing={closing}
        onClick={closeOnBackdropClick ? handleClose : undefined}
      />
      <DrawerContainer
        $position={position}
        $size={size}
        $closing={closing}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? 'drawer-title' : undefined}
        onClick={(e) => e.stopPropagation()}
      >
        {(title || showCloseButton) && (
          <DrawerHeader>
            {title && <DrawerTitle id="drawer-title">{title}</DrawerTitle>}
            {showCloseButton && (
              <CloseButton
                onClick={handleClose}
                aria-label="Close drawer"
                type="button"
              >
                <Icon icon={X} size="md" color="inherit" />
              </CloseButton>
            )}
          </DrawerHeader>
        )}

        <DrawerBody>{children}</DrawerBody>

        {footer && <DrawerFooter>{footer}</DrawerFooter>}
      </DrawerContainer>
    </>
  );
};
