// FAQTable.jsx
"use client";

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
  HelpCircle,
  Eye,
  EyeOff,
} from "lucide-react";
import { useMemo } from "react";
import Loader from "../common/Loader/Loader";

export default function FAQTable({
  faqs,
  isLoading,
  onEdit,
  onDelete,
  onToggleActive,
  deletingId,
}) {
  const columns = useMemo(
    () => [
      {
        accessorKey: "category",
        header: "Category",
        cell: ({ row }) => (
          <div className="text-[#9cb3a3] text-xs font-medium">
            {row.original.category}
          </div>
        ),
      },
      {
        accessorKey: "question",
        header: "Question",
        cell: ({ row }) => (
          <div className="max-w-md">
            <div className="text-[#d1f4e0] font-medium line-clamp-2">
              {row.original.question}
            </div>
          </div>
        ),
      },
      {
        accessorKey: "answer",
        header: "Answer",
        cell: ({ row }) => (
          <div className="max-w-lg">
            <div className="text-[#9cb3a3] text-sm line-clamp-2">
              {row.original.answer}
            </div>
          </div>
        ),
      },
      {
        accessorKey: "sortOrder",
        header: "Order",
        cell: ({ row }) => (
          <div className="text-center text-[#6ee7b7] font-mono">
            {row.original.sortOrder}
          </div>
        ),
      },
      {
        accessorKey: "isActive",
        header: () => <div className="text-center">Status</div>,
        cell: ({ row }) => (
          <div className="flex justify-center">
            <button
              onClick={() => onToggleActive(row.original)}
              className={`px-2 py-1 rounded-full text-xs font-medium transition-colors ${
                row.original.isActive
                  ? "bg-[#6ee7b7]/20 text-[#6ee7b7] hover:bg-[#6ee7b7]/30"
                  : "bg-[#9cb3a3]/20 text-[#9cb3a3] hover:bg-[#9cb3a3]/30"
              }`}
              disabled={deletingId === row.original.id}
            >
              {row.original.isActive ? (
                <span className="flex items-center gap-1">
                  <Eye className="w-3 h-3" />
                  Active
                </span>
              ) : (
                <span className="flex items-center gap-1">
                  <EyeOff className="w-3 h-3" />
                  Inactive
                </span>
              )}
            </button>
          </div>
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
              title="Edit FAQ"
              disabled={deletingId === row.original.id}
            >
              <Edit2 className="w-4 h-4" />
            </button>
            <button
              onClick={() => onDelete(row.original)}
              className="p-2 text-red-400 hover:bg-red-500/10 rounded-lg transition-colors disabled:opacity-50"
              title="Delete FAQ"
              disabled={deletingId === row.original.id}
            >
              {deletingId === row.original.id ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Trash2 className="w-4 h-4" />
              )}
            </button>
          </div>
        ),
        enableSorting: false,
      },
    ],
    [onEdit, onDelete, onToggleActive, deletingId]
  );

  const table = useReactTable({
    data: faqs,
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
    return <Loader text="Loading FAQs..." />;
  }

  if (!faqs.length) {
    return (
      <div className="flex items-center justify-center h-64 flex-col text-center">
        <HelpCircle className="w-10 h-10 text-[#6b8877] mb-2" />
        <p className="text-[#6b8877]">No FAQs found.</p>
        <p className="text-sm text-[#6b8877] mt-1">
          Create your first FAQ to get started.
        </p>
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
                      header.column.getCanSort()
                        ? "cursor-pointer select-none"
                        : ""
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
