import { useReactTable, getCoreRowModel, getSortedRowModel, getPaginationRowModel, getFilteredRowModel, flexRender } from "@tanstack/react-table";
import type { SortingState,PaginationState } from "@tanstack/react-table"; 
import { useState } from "react";
export default function TableRenderer({ data, columns }: any) {

    const [sorting, setSorting] = useState<SortingState>([]);
    const [pagination, setPagination] = useState<PaginationState>({
        pageIndex: 0,
        pageSize: 10
    });

    const [globalFilter, setGlobalFilter] = useState("");

    const table = useReactTable({
        data,
        columns,
        state: {
            sorting,
            pagination,
            globalFilter
        },
        onSortingChange: setSorting,
        onPaginationChange: setPagination,
        onGlobalFilterChange: setGlobalFilter,
        getCoreRowModel: getCoreRowModel(),
        getSortedRowModel: getSortedRowModel(),
        getPaginationRowModel: getPaginationRowModel(),
        getFilteredRowModel: getFilteredRowModel()
    });

    return (
        <>
            <div className='mt-4 mb-4'>
                <h2 className="text-lg font-bold mb-2">User Table</h2>
            </div>
            <div className="flex items-center justify-between mb-4 mt-4">
                <div className="mb-4">
                    <label>Show </label>
                    <select value={pagination.pageSize} className="border p-1" onChange={(e) => table.setPageSize(Number(e.target.value))}>
                        {[5, 10, 20].map((size) => (
                            <option key={size} value={size}>
                             {size}
                            </option>
                        ))}
                    </select>
                </div>
                <div className="mb-4 text-right">
                    <input value={globalFilter ?? ""} onChange={(e) => setGlobalFilter(e.target.value)} placeholder="Search..." />
                </div>
            </div>
            <table className="w-full border mt-4">
                <thead>
                    {table.getHeaderGroups().map((hg) => (
                    <tr key={hg.id}>
                        {hg.headers.map((header) => (
                        <th key={header.id} className="border p-2 cursor-pointer" onClick={header.column.getToggleSortingHandler()}>
                            {flexRender(header.column.columnDef.header, header.getContext())}

                            {{
                                asc: " 🔼",
                                desc: " 🔽"
                            }[header.column.getIsSorted() as string] ?? null}
                        </th>
                        ))}
                    </tr>
                    ))}
                </thead>

                <tbody>
                    {table.getRowModel().rows.map((row) => (
                        <tr key={row.id}>
                            {row.getVisibleCells().map((cell, index) => {
                                console.log(cell.getValue());

                                return (
                                    <td key={cell.id} className={`border p-2 ${index === 0 ? "text-left" : "text-center"}`}>
                                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                                    </td>
                                );
                            })}
                        </tr>
                    ))}
                </tbody>
            </table>

            <div className="flex gap-2 mt-4">
                {Array.from({ length: table.getPageCount() }, (_, i) => (
                    <button
                    key={i}
                    onClick={() => table.setPageIndex(i)}
                    className={`px-3 py-1 border ${
                        table.getState().pagination.pageIndex === i
                        ? "bg-blue-500 text-white"
                        : ""
                    }`}
                    >
                    {i + 1}
                    </button>
                ))}
            </div>
        </>
    );
}