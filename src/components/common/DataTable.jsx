import { ChevronLeft, ChevronRight, ChevronsUpDown } from "lucide-react";
import { useMemo, useState } from "react";

function DataTable({ columns, data, actions, searchable, searchPlaceholder = "Search..." }) {
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState({ key: "", direction: "asc" });
  const [page, setPage] = useState(1);
  const pageSize = 6;

  const processed = useMemo(() => {
    let rows = [...data];

    if (searchable && query) {
      rows = rows.filter((row) => JSON.stringify(row).toLowerCase().includes(query.toLowerCase()));
    }

    if (sort.key) {
      rows.sort((a, b) => {
        const first = a[sort.key];
        const second = b[sort.key];
        if (first < second) return sort.direction === "asc" ? -1 : 1;
        if (first > second) return sort.direction === "asc" ? 1 : -1;
        return 0;
      });
    }

    return rows;
  }, [data, query, searchable, sort]);

  const totalPages = Math.max(1, Math.ceil(processed.length / pageSize));
  const currentPage = Math.min(page, totalPages);
  const paged = processed.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  const toggleSort = (key) => {
    setSort((current) =>
      current.key === key ? { key, direction: current.direction === "asc" ? "desc" : "asc" } : { key, direction: "asc" }
    );
  };

  return (
    <div className="table-shell">
      {searchable ? (
        <div className="flex justify-end border-b border-[#ead6d2] p-3">
          <input
            className="field max-w-xs"
            value={query}
            placeholder={searchPlaceholder}
            onChange={(event) => {
              setPage(1);
              setQuery(event.target.value);
            }}
          />
        </div>
      ) : null}
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              {columns.map((column) => (
                <th key={column.key}>
                  <button className="flex items-center gap-1" onClick={() => toggleSort(column.key)}>
                    {column.label}
                    <ChevronsUpDown className="h-4 w-4" />
                  </button>
                </th>
              ))}
              {actions ? <th>Actions</th> : null}
            </tr>
          </thead>
          <tbody>
            {paged.map((row, index) => (
              <tr key={row.id || index}>
                {columns.map((column) => (
                  <td key={column.key}>{column.render ? column.render(row[column.key], row) : row[column.key]}</td>
                ))}
                {actions ? <td>{actions(row)}</td> : null}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex items-center justify-between border-t border-[#ead6d2] bg-[#fff8f6] px-4 py-3 text-sm">
        <p className="text-oe-muted">
          Showing {paged.length} of {processed.length} results
        </p>
        <div className="flex items-center gap-2">
          <button className="btn-secondary px-3 py-2" onClick={() => setPage((value) => Math.max(1, value - 1))}>
            <ChevronLeft className="h-4 w-4" />
          </button>
          <span className="min-w-12 text-center">
            {currentPage} / {totalPages}
          </span>
          <button className="btn-secondary px-3 py-2" onClick={() => setPage((value) => Math.min(totalPages, value + 1))}>
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

export default DataTable;
