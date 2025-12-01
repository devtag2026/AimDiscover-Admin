"use client";
import Loader from "../common/Loader/Loader";
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  flexRender,
} from "@tanstack/react-table";

import {
  ChevronUp,
  ChevronDown,
  ChevronsUpDown,
  Edit2,
  Trash2,
  Loader2,
  Package,
} from "lucide-react";
import { useMemo } from "react";

export default function PlansTable({ 
  plans, 
  isLoading, 
  onEdit, 
  onDelete, 
  deletingId 
}) {
  const columns = useMemo(
    () => [
      {
        accessorKey: "name",
        header: "Plan",
        cell: ({ row }) => (
          <div>
            <div className="flex items-center gap-2">
              <span className="font-medium text-[#d1f4e0]">
                {row.original.name}
              </span>
              {row.original.is_popular && (
                <span className="bg-yellow-500/20 text-yellow-400 px-2 py-0.5 rounded-full text-xs font-medium">
                  Popular
                </span>
              )}
              {row.original.is_trial && (
                <span className="bg-blue-500/20 text-blue-400 px-2 py-0.5 rounded-full text-xs font-medium">
                  Trial
                </span>
              )}
            </div>
            {row.original.description && (
              <div className="text-xs text-[#9cb3a3] mt-1 line-clamp-1">
                {row.original.description}
              </div>
            )}
          </div>
        ),
      },
      {
        accessorKey: "price",
        header: "Price",
        cell: ({ row }) => (
          <div className="flex flex-col">
            <span className="text-[#6ee7b7] font-medium">
              {row.original.currency} {(row.original.price / 100).toFixed(2)}
            </span>
            <span className="text-xs text-[#9cb3a3]">
              per {row.original.billing_period?.toLowerCase()}
            </span>
          </div>
        ),
      },
      {
        accessorKey: "features",
        header: "Features",
        cell: ({ row }) => (
          <span className="text-[#9cb3a3] text-sm">
            {row.original.features?.length || 0} feature{row.original.features?.length !== 1 ? 's' : ''}
          </span>
        ),
      },
      
      {
        id: "actions",
        header: () => <div className="text-center">Actions</div>,
        cell: ({ row }) => (
          <div className="flex items-center justify-center gap-2">
            <button
              onClick={() => onEdit(row.original)}
              className="p-2 text-[#6ee7b7] hover:bg-[#6ee7b7]/10 rounded-lg transition-colors"
              title="Edit plan"
              disabled={deletingId === row.original.id}
            >
              <Edit2 className="w-4 h-4" />
            </button>
            <button
              onClick={() => onDelete(row.original)}
              className="p-2 text-red-400 hover:bg-red-500/10 rounded-lg transition-colors disabled:opacity-50"
              title="Deactivate plan"
              disabled={deletingId === row.original.id}
            >
              {deletingId === row.original.id ? (
                <Loader className="w-4 h-4 loader" />
              ) : (
                <Trash2 className="w-4 h-4" />
              )}
            </button>
          </div>
        ),
        enableSorting: false,
      },
    ],
    [onEdit, onDelete, deletingId]
  );

  const table = useReactTable({
    data: plans,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
  });

  const getSortIcon = (isSorted) => {
    if (isSorted === "asc") return <ChevronUp className="w-3 h-3" />;
    if (isSorted === "desc") return <ChevronDown className="w-3 h-3" />;
    return <ChevronsUpDown className="w-3 h-3 opacity-50" />;
  };

  if (isLoading) {
    return (
     <Loader text={"Loading Categories"}  />
    );
  }

  if (!plans.length) {
    return (
      <div className="flex items-center justify-center h-64 flex-col text-center">
        <Package className="w-10 h-10 text-[#6b8877] mb-2" />
        <p className="text-[#6b8877]">No plans found.</p>
        <p className="text-sm text-[#6b8877] mt-1">Create your first plan to get started.</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto border border-[#1a2420] rounded-lg">
      <table className="min-w-full text-sm border-collapse">
        <thead className="bg-[#0f1512] text-[#6ee7b7] uppercase text-[12px] tracking-wider">
          {table.getHeaderGroups().map((headerGroup) => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <th
                  key={header.id}
                  className="px-4 py-3 text-left font-medium border-b border-[#1a2420]"
                >
                  <div
                    className={`flex items-center gap-1 ${
                      header.column.getCanSort() ? "cursor-pointer select-none" : ""
                    }`}
                    onClick={
                      header.column.getCanSort()
                        ? header.column.getToggleSortingHandler()
                        : undefined
                    }
                  >
                    {flexRender(
                      header.column.columnDef.header,
                      header.getContext()
                    )}
                    {header.column.getCanSort() &&
                      getSortIcon(header.column.getIsSorted())}
                  </div>
                </th>
              ))}
            </tr>
          ))}
        </thead>

        <tbody>
          {table.getRowModel().rows.map((row) => (
            <tr
              key={row.id}
              className="border-b border-[#1a2420] hover:bg-[#6ee7b7]/10 transition-all duration-200"
            >
              {row.getVisibleCells().map((cell) => (
                <td key={cell.id} className="px-4 py-3 text-[#d1f4e0]">
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}


