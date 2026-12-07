"use client";

import { useEffect } from "react";

const isResizeObserverMessage = (message?: string) =>
  typeof message === "string" && message.includes("ResizeObserver loop");

const extractMessage = (value: unknown): string | undefined => {
  if (typeof value === "string") return value;
  if (value instanceof Error) return value.message;
  if (
    value &&
    typeof value === "object" &&
    "message" in value &&
    typeof (value as { message?: unknown }).message === "string"
  ) {
    return (value as { message: string }).message;
  }
  return undefined;
};

export function ResizeObserverErrorHandler() {
  useEffect(() => {
    const originalConsoleError = window.console.error;
    const originalReportError = window.reportError;

    window.console.error = (...args: unknown[]) => {
      if (args.some((arg) => isResizeObserverMessage(extractMessage(arg)))) {
        return;
      }
      originalConsoleError(...args);
    };

    if (originalReportError) {
      window.reportError = (error: unknown) => {
        if (isResizeObserverMessage(extractMessage(error))) {
          return;
        }
        originalReportError(error);
      };
    }

    return () => {
      window.console.error = originalConsoleError;
      if (originalReportError) {
        window.reportError = originalReportError;
      }
    };
  }, []);

  return null;
}
