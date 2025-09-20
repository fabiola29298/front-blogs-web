"use client"
import { Badge } from "@/src/components/ui/badge";
import { ColumnDef, FilterFn, Row, SortDirection } from "@tanstack/react-table"
import { Blog, Status } from "@/src/interfaces/blog.interface"
import { Button } from "../../ui/button";
import { ChevronUp, ChevronDown, Ellipsis, PencilLine, Trash2  } from 'lucide-react';

// SortedIcon component displays the sorting direction icon (ChevronUp or ChevronDown)
// depending on whether the column is sorted in ascending or descending order.
const SortedIcon = ({ isSorted }: { isSorted: false | SortDirection }) => {
  if (isSorted === "asc") {
    return <ChevronUp className="h-4 w-4" />;
  }

  if (isSorted === "desc") {
    return <ChevronDown className="h-4 w-4" />;
  }

  return null;
};
type Variant = "default" | "gray" | "green" ;  // Los valores válidos de variant

// Mapping of status to corresponding badge color/variant.
// It maps each status to a color variant used in the Badge component.
const variantMap: Record<Status, Variant> = {
  Publico: "green",
  Borrador: "gray",
  Archivado: "gray",
};

// formatDate function formats the given Date object into a string with "dd-mm-yy" format.
// It uses the `toLocaleDateString` method with Spanish locale (es-ES) to format the date.
const formatDate = (date: Date): string => {
  return date.toLocaleDateString("es-ES", {
    day: "numeric",   // Día del mes
    month: "numeric", // Mes en número
    year: "2-digit",  // Año con dos dígitos
  });
};

export const columns: ColumnDef<Blog>[] = [
  {
    accessorKey: "title",
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Titulo
          <SortedIcon isSorted={column.getIsSorted()} />
        </Button>
      );
    },
  },
  {
    accessorKey: "status",
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Status
          <SortedIcon isSorted={column.getIsSorted()} />
        </Button>
      );
    },
    cell: ({ row }) => {
      const status = row.getValue("status") as Status;
      const variant: Variant = variantMap[status] ?? "gray"; 

      return (
        <Badge variant={variant} capitalize>
          {status}
        </Badge>
      );
    },
  }, 
  {
    accessorKey: "categories",
    header: "Categoria",
    cell: ({ row }) => {  
      const categories = row.getValue("categories") as string[];
      const categoriesText = categories.join(", ").slice(0, 15);
      return <div>{categoriesText}...</div>;
    },
  },
  {
    accessorKey: "likes",
    header: "Me gusta",
  },
  {
    accessorKey: "comments",
    header: "Comentarios",
  },
  {
    accessorKey: "created_at",
    header: "Creado",
    cell: ({ row }) => { 
      const created_at: Date = row.getValue("created_at");
      const smallDate = formatDate(created_at);
      return <div className="text-right font-medium">{smallDate}</div>;
    },
  },
  {
    accessorKey: "updated_at",
    header: "Actualizado",
    cell: ({ row }) => { 
      const updated_at: Date = row.getValue("updated_at");
      const smallDate = formatDate(updated_at);
      return <div className="text-right font-medium">{smallDate}</div>;
    },
  },
  {
    accessorKey: "edit",
    header: "Editar",
    cell: ({ row }) => { 
      //const blog = row.original;
      return (
      <Button variant="wborder" className="h-8 w-8 p-0">
        <PencilLine/>
      </Button>
      );
    },
  },
  {
    accessorKey: "delete",
    header: "Borrar",
    cell: ({ row }) => { 
      //const blog = row.original;
      return (
      <Button variant="wborder" className="h-8 w-8 p-0">
        <Trash2/>
      </Button>
      );
    },
  },
]