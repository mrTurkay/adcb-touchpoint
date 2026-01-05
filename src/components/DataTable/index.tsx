'use client';

import { cn } from '@/lib/utils';

export interface TableColumn {
  key: string;
  header: string;
  width?: string;
  align?: 'left' | 'center' | 'right';
}

export interface TableCell {
  value: string;
  subtitle?: string;
  rowSpan?: number;
  colSpan?: number;
}

export interface TableRow {
  cells: TableCell[];
}

interface DataTableProps {
  columns: TableColumn[];
  rows: TableRow[];
  className?: string;
}

export default function DataTable({
  columns,
  rows,
  className,
}: DataTableProps) {
  return (
    <div
      className={cn(
        'w-full overflow-hidden border border-[#E8E8ED] rounded-[24px]',
        className
      )}
    >
      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr
              className="relative border-b-2 border-transparent"
              style={{
                borderImage:
                  'linear-gradient(90deg, #680C61 0%, #D10057 35%, #DF0041 60%, #FF5B51 100%) 1',
              }}
            >
              {columns.map(column => (
                <th
                  key={column.key}
                  className={cn(
                    'px-6 py-4 text-[#1E1E1E] text-base font-bold font-dm bg-white',
                    column.align === 'center' && 'text-center',
                    column.align === 'right' && 'text-right rtl:text-left',
                    !column.align && 'text-left rtl:text-right'
                  )}
                  style={{ width: column.width }}
                >
                  {column.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, rowIndex) => (
              <tr
                key={rowIndex}
                className={cn(
                  rowIndex % 2 === 0 ? 'bg-white' : 'bg-[#F9F9F9]',
                  rowIndex !== rows.length - 1 && 'border-b border-[#E8E8ED]'
                )}
              >
                {row.cells.map((cell, cellIndex) => (
                  <td
                    key={cellIndex}
                    rowSpan={cell.rowSpan}
                    colSpan={cell.colSpan}
                    className={cn(
                      'px-6 py-3 text-[13px] text-[#1E1E1E] font-dm',
                      'align-middle',
                      cellIndex === 0 && 'ps-6'
                    )}
                  >
                    {cell.subtitle ? (
                      <div className="flex flex-col gap-0.5">
                        <span className="text-[10px] font-medium text-[#979797]">
                          {cell.subtitle}
                        </span>
                        <span className="text-[13px] font-normal text-[#1E1E1E]">
                          {cell.value}
                        </span>
                      </div>
                    ) : (
                      <span className="text-[13px] font-normal text-[#1E1E1E]">
                        {cell.value}
                      </span>
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
