"use client";

import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  flexRender,
} from "@tanstack/react-table";
import { ChevronUp, ChevronDown, ChevronsUpDown, UserX } from "lucide-react";
import { format } from "date-fns";
import DeleteUserButton from "../Admin/deleteUserBtn";
import { useMemo } from "react";
import Loader from "../common/Loader/Loader";

export default function UsersTable({ users, isLoading,onUserDeleted }) {
  const columns = useMemo(
    ()=>[
    {
    accessorKey: "name",
      header: "Name",
      cell: ({ row }) => (
        <div>
          <div className="font-medium text-[#d1f4e0]">{row.original.name}</div>
          <div className="text-xs text-[#9cb3a3]">{row.original.email}</div>
        </div>
      ),
    },
    {
      accessorKey: "status",
      header: "Status",
      cell: ({ row }) =>
        row.original.is_email_verified ? (
          <span className="bg-green-500/20 text-green-400 px-2 py-1 rounded-full text-xs font-medium">
            Verified
          </span>
        ) : (
          <span className="bg-yellow-500/20 text-yellow-400 px-2 py-1 rounded-full text-xs font-medium">
            Pending
          </span>
        ),
    },
    {
      accessorKey: "createdAt",
      header: "Created At",
      cell: ({ row }) => (
        <span className="text-[#9cb3a3]">
          {format(new Date(row.original.createdAt), "MMM dd, yyyy")}
        </span>
      ),
    },
    {
      id: "actions",
      header: () => <div className="text-center">Actions</div>,
      cell: ({ row }) => (
        <div className="flex items-center justify-center gap-2">
          <DeleteUserButton
            userId={row.original._id || row.original.id}
            userName={row.original.name || row.original.email}
          />
        </div>
      ),
      enableSorting: false,
    },
  ],
[onUserDeleted]
)

  const table = useReactTable({
    data: users,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
  });

  if (isLoading) {
    return (
    <Loader text={"Loading users..."} />
    );
  }

  if (!users.length) {
    return (
      <div className="flex items-center justify-center h-64 flex-col text-center">
        <UserX className="w-10 h-10 text-[#6b8877] mb-2" />
        <p className="text-[#6b8877]">No users found.</p>
      </div>
    );
  }

  const getSortIcon = (isSorted) => {
    if (isSorted === "asc") {
      return <ChevronUp className="w-3 h-3" />;
    }
    if (isSorted === "desc") {
      return <ChevronDown className="w-3 h-3" />;
    }
    return <ChevronsUpDown className="w-3 h-3 opacity-50" />;
  };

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
                      header.column.getCanSort() ? "cursor-pointer" : ""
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