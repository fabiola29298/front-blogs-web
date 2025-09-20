import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}


// formatDate function formats the given Date object into a string with "dd-mm-yy" format.
// It uses the `toLocaleDateString` method with Spanish locale (es-ES) to format the date.
export const formatDate = (date: Date): string => {
  return date.toLocaleDateString("es-ES", {
    day: "numeric",   // Día del mes
    month: "numeric", // Mes en número
    year: "2-digit",  // Año con dos dígitos
  });
};