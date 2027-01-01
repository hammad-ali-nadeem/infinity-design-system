
import type { ReactNode } from "react";

import { Button } from "../button";
import { Modal, type ModalSize } from "../modal";

import "./AlertDialog.css";

export type AlertDialogVariant =
  | "info"
  | "success"
  | "warning"
  | "danger";

export interface AlertDialogProps {
  open: boolean;
  onClose: () => void;
  title: ReactNode;
  description?: ReactNode;
  children?: ReactNode;
  icon?: ReactNode;
  actionText?: string;
  variant?: AlertDialogVariant;
  actionDisabled?: boolean;
  size?: ModalSize;
  closeOnEscape?: boolean;
  closeOnBackdrop?: boolean;
  showCloseButton?: boolean;
  ariaLabel?: string;
}

export function AlertDialog({
  open,
  onClose,
  title,
  description,
  children,
  icon,
  actionText = "OK",
  variant = "info",
  actionDisabled = false,
  size = "sm",
  closeOnEscape = true,
  closeOnBackdrop = false,
  showCloseButton = false,
  ariaLabel,
}: AlertDialogProps) {
  const handleAction = () => {
    if (actionDisabled) {
      return;
    }

    onClose();
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={title}
      description={description}
      size={size}
      ariaLabel={ariaLabel}
      closeOnEscape={closeOnEscape}
      closeOnBackdrop={closeOnBackdrop}
      showCloseButton={showCloseButton}
      footer={
        <div className="ds-alert-dialog__actions">
          <Button
            type="button"
            variant={variant === "danger" ? "destructive" : "primary"}
            disabled={actionDisabled}
            onClick={handleAction}
          >
            {actionText}
          </Button>
        </div>
      }
    >
      {icon || children ? (
        <div
          className="ds-alert-dialog__content"
          data-variant={variant}
        >
          {icon ? (
            <div className="ds-alert-dialog__icon" aria-hidden="true">
              {icon}
            </div>
          ) : null}

          {children ? (
            <div className="ds-alert-dialog__body">
              {children}
            </div>
          ) : null}
        </div>
      ) : null}
    </Modal>
  );
}

export default AlertDialog;
