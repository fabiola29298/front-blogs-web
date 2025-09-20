
"use client"

import { useEffect, useState } from 'react';
import { marked } from 'marked'; // Importamos marked para convertir Markdown a HTML
import DOMPurify from 'dompurify'; // Importamos DOMPurify para sanitizar el HTML

interface MarkdownRendererProps {
  content: string | Promise<string>; // El contenido puede ser un string o una promesa
}

export const MarkdownRenderer: React.FC<MarkdownRendererProps> = ({ content }) => {
  const [sanitizedContentHtml, setSanitizedContentHtml] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(true); // Estado para gestionar la carga

  useEffect(() => {
    const fetchContent = async () => {
      // Verificamos si el contenido es una promesa
      const resolvedContent = content instanceof Promise ? await content : content;

      // Convertir el contenido Markdown a HTML
      const contentHtml = marked(resolvedContent) as string ;

      // Sanitizar el contenido HTML con DOMPurify
      const sanitizedHtml = DOMPurify.sanitize(contentHtml);

      // Actualizamos el estado con el contenido HTML sanitizado
      setSanitizedContentHtml(sanitizedHtml);
      setIsLoading(false); // Terminamos la carga
    };

    fetchContent();
  }, [content]);

  if (isLoading) {
    return <div>Loading...</div>; // Muestra algo mientras se carga el contenido
  }

  return <div dangerouslySetInnerHTML={{ __html: sanitizedContentHtml }} />;
};

export default MarkdownRenderer;
