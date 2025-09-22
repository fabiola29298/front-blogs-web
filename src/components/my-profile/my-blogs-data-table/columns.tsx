"use client"
import { Badge } from "@/src/components/ui/badge";
import { ColumnDef, SortDirection } from "@tanstack/react-table"
import { Blog, Status } from "@/src/interfaces/blog.interface"
import { Button } from "../../ui/button";
import { ChevronUp, ChevronDown, PencilLine, Trash2  } from 'lucide-react';
import { formatDate } from "@/src/lib/utils"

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
  Published: "green",
  draft: "gray",
  archived: "gray",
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
          Estado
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
    accessorKey: "likesCount",
    header: "Me gusta",
  },
  {
    accessorKey: "commentsCount",
    header: "Comentarios",
  },
  {
    accessorKey: "createdAt",
    header: "Creado",
    cell: ({ row }) => { 
      const smallDate = formatDate(row.getValue("createdAt"));
      return <div className="text-right font-medium">{smallDate}</div>;
    },
  },
  {
    accessorKey: "updatedAt",
    header: "Actualizado",
    cell: ({ row }) => { 
      const smallDate = formatDate(row.getValue("updatedAt"));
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