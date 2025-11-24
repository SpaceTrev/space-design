'use client';

import React, { forwardRef } from 'react';
import styled from '@emotion/styled';
import { Icon } from '../../icons/Icon';
import { Check } from 'lucide-react';

// ============================================================================
// Types
// ============================================================================

export type CheckboxSize = 'sm' | 'md' | 'lg';

export interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  /** Size preset */
  size?: CheckboxSize;
  /** Label text */
  label?: string;
  /** Helper text below checkbox */
  helperText?: string;
  /** Error message */
  error?: string;
  /** Indeterminate state */
  indeterminate?: boolean;
}

// ============================================================================
// Styled Components
// ============================================================================

const CheckboxWrapper = styled.label<{ $disabled?: boolean }>`
  display: inline-flex;
  align-items: flex-start;
  gap: ${({ theme }) => theme.spacing.sm};
  cursor: ${({ $disabled }) => ($disabled ? 'not-allowed' : 'pointer')};
  user-select: none;
`;

const CheckboxContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.xs};
`;

const HiddenCheckbox = styled.input`
  position: absolute;
  opacity: 0;
  width: 0;
  height: 0;
`;

const StyledCheckbox = styled.div<{
  $size: CheckboxSize;
  $checked: boolean;
  $indeterminate?: boolean;
  $disabled?: boolean;
  $error?: boolean;
}>`
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  border: 2px solid ${({ theme, $checked, $indeterminate, $error }) =>
    $error
      ? theme.palette.semantic.error.border
      : $checked || $indeterminate
      ? theme.palette.primary[600]
      : theme.palette.neutral[300]};
  border-radius: ${({ theme }) => theme.radius.sm};
  background: ${({ theme, $checked, $indeterminate }) =>
    $checked || $indeterminate ? theme.palette.primary[600] : theme.palette.neutral[50]};
  transition: all ${({ theme }) => theme.motion.duration.fast}ms
    ${({ theme }) => theme.motion.easing.easeInOut};
  
  /* Size */
  ${({ $size }) => {
    switch ($size) {
      case 'sm':
        return `
          width: 16px;
          height: 16px;
        `;
      case 'md':
        return `
          width: 20px;
          height: 20px;
        `;
      case 'lg':
        return `
          width: 24px;
          height: 24px;
        `;
    }
  }}
  
  ${({ $disabled, theme }) =>
    $disabled &&
    `
    opacity: 0.5;
    cursor: not-allowed;
  `}
  
  ${({ $checked, $indeterminate, theme }) =>
    !($checked || $indeterminate) &&
    `
    ${HiddenCheckbox}:hover + & {
      border-color: ${theme.palette.neutral[400]};
    }
    
    ${HiddenCheckbox}:focus-visible + & {
      border-color: ${theme.palette.primary[500]};
      box-shadow: 0 0 0 3px ${theme.palette.primary[500]}20;
    }
  `}
  
  ${({ $checked, $indeterminate, theme }) =>
    ($checked || $indeterminate) &&
    `
    ${HiddenCheckbox}:hover + & {
      background: ${theme.palette.primary[700]};
      border-color: ${theme.palette.primary[700]};
    }
    
    ${HiddenCheckbox}:focus-visible + & {
      box-shadow: 0 0 0 3px ${theme.palette.primary[500]}20;
    }
  `}
`;

const CheckIconWrapper = styled.div<{ $size: CheckboxSize }>`
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  
  ${({ $size }) => {
    switch ($size) {
      case 'sm':
        return `
          svg {
            width: 12px;
            height: 12px;
          }
        `;
      case 'md':
        return `
          svg {
            width: 14px;
            height: 14px;
          }
        `;
      case 'lg':
        return `
          svg {
            width: 16px;
            height: 16px;
          }
        `;
    }
  }}
`;

const IndeterminateLine = styled.div`
  width: 60%;
  height: 2px;
  background: white;
  border-radius: 1px;
`;

const LabelText = styled.span<{ $size: CheckboxSize; $disabled?: boolean }>`
  color: ${({ theme, $disabled }) =>
    $disabled ? theme.palette.neutral[500] : theme.palette.neutral[900]};
  font-size: ${({ theme, $size }) => {
    switch ($size) {
      case 'sm':
        return `${theme.typography.fontSize.sm}px`;
      case 'md':
        return `${theme.typography.fontSize.base}px`;
      case 'lg':
        return `${theme.typography.fontSize.lg}px`;
    }
  }};
  line-height: 1.5;
`;

const HelperText = styled.span<{ $error?: boolean }>`
  font-size: ${({ theme }) => theme.typography.fontSize.xs}px;
  color: ${({ theme, $error }) =>
    $error ? theme.palette.semantic.error.text : theme.palette.neutral[600]};
  margin-left: ${({ theme }) => theme.spacing.lg};
`;

// ============================================================================
// Component
// ============================================================================

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  (
    {
      size = 'md',
      label,
      helperText,
      error,
      indeterminate = false,
      checked,
      disabled,
      onChange,
      ...props
    },
    ref
  ) => {
    const isChecked = indeterminate ? false : checked;
    const displayHelperText = error || helperText;

    return (
      <CheckboxContainer>
        <CheckboxWrapper $disabled={disabled}>
          <HiddenCheckbox
            ref={ref}
            type="checkbox"
            checked={isChecked}
            disabled={disabled}
            onChange={onChange}
            {...props}
          />
          <StyledCheckbox
            $size={size}
            $checked={!!checked}
            $indeterminate={indeterminate}
            $disabled={disabled}
            $error={!!error}
          >
            {indeterminate ? (
              <IndeterminateLine />
            ) : (
              checked && (
                <CheckIconWrapper $size={size}>
                  <Check />
                </CheckIconWrapper>
              )
            )}
          </StyledCheckbox>
          {label && (
            <LabelText $size={size} $disabled={disabled}>
              {label}
            </LabelText>
          )}
        </CheckboxWrapper>
        {displayHelperText && <HelperText $error={!!error}>{displayHelperText}</HelperText>}
      </CheckboxContainer>
    );
  }
);

Checkbox.displayName = 'Checkbox';
