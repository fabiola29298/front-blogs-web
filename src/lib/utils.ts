import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import { format, parseISO } from 'date-fns';
import { es } from 'date-fns/locale'; 

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}


// formatDate function formats the given Date object into a string with "dd-mm-yy" format.
// It uses the `toLocaleDateString` method with Spanish locale (es-ES) to format the date.
export function formatDate(dateString: string): string {
  try {
    const date = parseISO(dateString); // Parsea el ISO string
    // Formatea la fecha como quieras, por ejemplo "22 de septiembre de 2025"
    return format(date, 'dd MMMM yyyy', { locale: es });
  } catch (error) {
    console.error("Error formatting date:", dateString, error);
    return dateString; // En caso de error, devuelve el string original
  }
}