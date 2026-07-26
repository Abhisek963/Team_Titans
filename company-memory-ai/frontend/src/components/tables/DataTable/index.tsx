import React from 'react';

interface DataTableProps<T> {
  data: T[];
  columns: {
    header: string;
    accessor: keyof T | ((row: T) => React.ReactNode);
  }[];
}

export function DataTable<T>({ data, columns }: DataTableProps<T>) {
  return (
    <div className="overflow-x-auto border border-[#e5e7eb] rounded-xl bg-white shadow-sm">
      <table className="w-full text-left border-collapse text-xs">
        <thead>
          <tr className="border-b border-[#e5e7eb] bg-gray-50 text-gray-400 font-bold uppercase tracking-wider">
            {columns.map((col, idx) => (
              <th key={idx} className="p-3.5">{col.header}</th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-[#e5e7eb]">
          {data.map((row, rowIdx) => (
            <tr key={rowIdx} className="hover:bg-gray-50/50 transition-colors text-gray-700">
              {columns.map((col, colIdx) => {
                const cellVal = typeof col.accessor === 'function'
                  ? col.accessor(row)
                  : (row[col.accessor] as React.ReactNode);
                return (
                  <td key={colIdx} className="p-3.5">
                    {cellVal}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default DataTable;
