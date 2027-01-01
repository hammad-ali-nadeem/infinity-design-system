import {
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";

export interface PortalProps {
  children: ReactNode;
  container?: Element | DocumentFragment | null;
  disabled?: boolean;
}

export const Portal = ({
  children,
  container,
  disabled = false,
}: PortalProps) => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (disabled) {
    return <>{children}</>;
  }

  if (!mounted || typeof document === "undefined") {
    return null;
  }

  const target = container ?? document.body;

  return createPortal(children, target);
};

Portal.displayName = "Portal";