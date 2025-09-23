"use client";

import "reflect-metadata";
import { ReactNode } from "react";

interface DIProviderProps {
  children: ReactNode;
}

export function DIProvider({ children }: DIProviderProps) {
  return <>{children}</>;
}
