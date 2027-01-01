
import type { ReactNode } from "react";

import { Button } from "../button";
import { Modal, type ModalSize } from "../modal";

import "./ConfirmationDialog.css";

export type ConfirmationDialogVariant =
  | "primary"
  | "destructive";

export interface ConfirmationDialogProps {
  open: boolean;
  onConfirm: () => void;
  onCancel: () => void;
  title: ReactNode;
  description?: ReactNode;
  children?: ReactNode;
  confirmText?: string;
  cancelText?: string;
  confirmVariant?: ConfirmationDialogVariant;
  confirmLoading?: boolean;
  confirmDisabled?: boolean;
  size?: ModalSize;
  closeOnEscape?: boolean;
  closeOnBackdrop?: boolean;
  showCloseButton?: boolean;
  ariaLabel?: string;
}

export function ConfirmationDialog({
  open,
  onConfirm,
  onCancel,
  title,
  description,
  children,
  confirmText = "Confirm",
  cancelText = "Cancel",
  confirmVariant = "primary",
  confirmLoading = false,
  confirmDisabled = false,
  size = "sm",
  closeOnEscape = true,
  closeOnBackdrop = false,
  showCloseButton = false,
  ariaLabel,
}: ConfirmationDialogProps) {
  const handleConfirm = () => {
    if (confirmLoading || confirmDisabled) {
      return;
    }

    onConfirm();
  };

  return (
    <Modal
      open={open}
      onClose={onCancel}
      title={title}
      description={description}
      size={size}
      ariaLabel={ariaLabel}
      closeOnEscape={closeOnEscape}
      closeOnBackdrop={closeOnBackdrop}
      showCloseButton={showCloseButton}
      footer={
        <div className="ds-confirmation-dialog__actions">
          <Button
            type="button"
            variant="secondary"
            disabled={confirmLoading}
            onClick={onCancel}
          >
            {cancelText}
          </Button>

          <Button
            type="button"
            variant={
              confirmVariant === "destructive"
                ? "destructive"
                : "primary"
            }
            loading={confirmLoading}
            disabled={confirmDisabled}
            onClick={handleConfirm}
          >
            {confirmText}
          </Button>
        </div>
      }
    >
      {children ?? null}
    </Modal>
  );
}

export default ConfirmationDialog;
