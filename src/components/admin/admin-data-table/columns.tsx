"use client"
import { Badge } from "@/src/components/ui/badge";
import { ColumnDef, SortDirection } from "@tanstack/react-table"
import { Blog, Status } from "@/src/interfaces/blog.interface"
import { Button } from "../../ui/button";
import { ChevronUp, ChevronDown, PencilLine, Trash2, Heart, MessageCircle   } from 'lucide-react';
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
  Publico: "green",
  Borrador: "gray",
  Archivado: "gray",
};
 

export const columns: ColumnDef<Blog>[] = [
  {
    accessorKey: "title",
    enableGlobalFilter: true, 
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
    enableGlobalFilter: true, 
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
    accessorKey: "author",
    enableGlobalFilter: true, 
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Autor
          <SortedIcon isSorted={column.getIsSorted()} />
        </Button>
      );
    },
    cell: ({ row }) => {  
      const categories = row.getValue("author") as string;
      const categoriesText = categories.slice(0, 10);
      return <div>{categoriesText}...</div>;
    },
  },
  {
    accessorKey: "categories",
    enableGlobalFilter: false, 
    header: "Categoria",
    cell: ({ row }) => {  
      const categories = row.getValue("categories") as string[];
      const categoriesText = categories.join(", ").slice(0, 15);
      return <div>{categoriesText}...</div>;
    },
  },
  {
    accessorKey: "likes",
    enableGlobalFilter: false, 
    header: () => {
      return ( 
          <div>
            <Heart size={18}/>
            <p className="hidden" >Likes</p>
          </div>
      );
    },
  },
  {
    accessorKey: "comments",
    enableGlobalFilter: false, 
    header: () => {
      return ( 
          <div>
            <MessageCircle size={18}/>
            <p className="hidden">Comentarios</p>
          </div>
      );
    },
  },
  {
    accessorKey: "created_at",
    enableGlobalFilter: false, 
    header: "Creado",
    cell: ({ row }) => { 
      const created_at: Date = row.getValue("created_at");
      const smallDate = formatDate(created_at);
      return <div className="text-right font-medium">{smallDate}</div>;
    },
  },
  {
    accessorKey: "updated_at",
    enableGlobalFilter: false, 
    header: "Actualizado",
    cell: ({ row }) => { 
      const updated_at: Date = row.getValue("updated_at");
      const smallDate = formatDate(updated_at);
      return <div className="text-right font-medium">{smallDate}</div>;
    },
  },
  {
    accessorKey: "edit",
    enableGlobalFilter: false, 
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
    enableGlobalFilter: false, 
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