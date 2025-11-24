'use client';

import React, { useEffect, useRef } from 'react';
import styled from '@emotion/styled';
import { keyframes } from '@emotion/react';
import type { Theme } from '../../theme/types';
import { Icon } from '../../icons/Icon';
import { X } from 'lucide-react';

// ============================================================================
// Types
// ============================================================================

export type ModalSize = 'sm' | 'md' | 'lg' | 'xl' | 'full';

export interface ModalProps {
  /** Whether the modal is open */
  open: boolean;
  
  /** Callback fired when the modal requests to be closed */
  onClose: () => void;
  
  /** Modal title */
  title?: string;
  
  /** Modal size */
  size?: ModalSize;
  
  /** Modal content */
  children: React.ReactNode;
  
  /** Footer content (typically action buttons) */
  footer?: React.ReactNode;
  
  /** Whether to show the close button in header */
  showCloseButton?: boolean;
  
  /** Whether clicking the backdrop closes the modal */
  closeOnBackdropClick?: boolean;
  
  /** Whether pressing Escape closes the modal */
  closeOnEscape?: boolean;
  
  /** Disable body scroll when modal is open */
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

const slideUp = keyframes`
  from {
    opacity: 0;
    transform: translate(-50%, -45%);
  }
  to {
    opacity: 1;
    transform: translate(-50%, -50%);
  }
`;

const slideDown = keyframes`
  from {
    opacity: 1;
    transform: translate(-50%, -50%);
  }
  to {
    opacity: 0;
    transform: translate(-50%, -45%);
  }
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

const ModalContainer = styled.div<{ $size: ModalSize; $closing?: boolean }>`
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  background: ${({ theme }) => theme.palette.neutral[50]};
  border-radius: ${({ theme }) => theme.radius.lg};
  box-shadow: ${({ theme }) => theme.shadows.xl};
  z-index: ${({ theme }) => theme.zIndex.modal + 1};
  max-height: 90vh;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  
  /* Size variants */
  ${({ $size }) => {
    switch ($size) {
      case 'sm':
        return `
          width: 90%;
          max-width: 400px;
        `;
      case 'md':
        return `
          width: 90%;
          max-width: 600px;
        `;
      case 'lg':
        return `
          width: 90%;
          max-width: 800px;
        `;
      case 'xl':
        return `
          width: 90%;
          max-width: 1200px;
        `;
      case 'full':
        return `
          width: 95vw;
          height: 95vh;
          max-width: none;
          max-height: 95vh;
        `;
      default:
        return `
          width: 90%;
          max-width: 600px;
        `;
    }
  }}
  
  animation: ${({ $closing }) => ($closing ? slideDown : slideUp)}
    ${({ theme }) => theme.motion.duration.base}ms
    ${({ theme }) => theme.motion.easing.easeInOut};
`;

const ModalHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: ${({ theme }) => `${theme.spacing.lg} ${theme.spacing.xl}`};
  border-bottom: 1px solid ${({ theme }) => theme.palette.neutral[200]};
  flex-shrink: 0;
`;

const ModalTitle = styled.h2`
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

const ModalBody = styled.div`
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

const ModalFooter = styled.div`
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

export const Modal: React.FC<ModalProps> = ({
  open,
  onClose,
  title,
  size = 'md',
  children,
  footer,
  showCloseButton = true,
  closeOnBackdropClick = true,
  closeOnEscape = true,
  lockScroll = true,
}) => {
  const [closing, setClosing] = React.useState(false);
  const modalRef = useRef<HTMLDivElement>(null);

  // Handle close animation
  const handleClose = () => {
    setClosing(true);
    // Wait for animation to finish before calling onClose
    setTimeout(() => {
      onClose();
      setClosing(false);
    }, 200); // Match animation duration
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

  // Focus trap
  useEffect(() => {
    if (!open) return;

    const focusableElements = modalRef.current?.querySelectorAll<HTMLElement>(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );

    if (focusableElements && focusableElements.length > 0) {
      focusableElements[0].focus();
    }
  }, [open]);

  if (!open && !closing) return null;

  return (
    <>
      <Backdrop
        $closing={closing}
        onClick={closeOnBackdropClick ? handleClose : undefined}
      />
      <ModalContainer
        ref={modalRef}
        $size={size}
        $closing={closing}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? 'modal-title' : undefined}
        onClick={(e) => e.stopPropagation()}
      >
        {(title || showCloseButton) && (
          <ModalHeader>
            {title && <ModalTitle id="modal-title">{title}</ModalTitle>}
            {showCloseButton && (
              <CloseButton
                onClick={handleClose}
                aria-label="Close modal"
                type="button"
              >
                <Icon icon={X} size="md" color="inherit" />
              </CloseButton>
            )}
          </ModalHeader>
        )}

        <ModalBody>{children}</ModalBody>

        {footer && <ModalFooter>{footer}</ModalFooter>}
      </ModalContainer>
    </>
  );
};
