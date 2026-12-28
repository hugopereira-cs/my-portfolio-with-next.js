"use client";

import { Check, Copy } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";

const COPY_FEEDBACK_DURATION_MS = 2500;

export interface CopyEmailButtonProps {
  email: string;
  className?: string;
}

export function CopyEmailButton({ email, className }: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  async function handleCopy() {
    if (typeof navigator === "undefined" || !navigator.clipboard?.writeText) {
      return;
    }

    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);

      if (timeoutRef.current !== null) {
        clearTimeout(timeoutRef.current);
      }

      timeoutRef.current = setTimeout(() => {
        setCopied(false);
        timeoutRef.current = null;
      }, COPY_FEEDBACK_DURATION_MS);
    } catch {
      setCopied(false);
    }
  }

  return (
    <>
      <Button type="button" tone="accent" size="sm" onClick={handleCopy} className={className}>
        {copied ? (
          <>
            <Check aria-hidden="true" className="h-3.5 w-3.5" />
            <span>E-mail copiado!</span>
          </>
        ) : (
          <>
            <Copy aria-hidden="true" className="h-3.5 w-3.5" />
            <span>Copiar e-mail</span>
          </>
        )}
      </Button>
      <span role="status" aria-live="polite" className="sr-only">
        {copied ? "E-mail copiado para a área de transferência." : ""}
      </span>
    </>
  );
}
