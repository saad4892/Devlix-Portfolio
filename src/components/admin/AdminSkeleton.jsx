/** Table body skeleton rows — keeps header visible, avoids empty-state flash. */
export function AdminTableSkeleton({ columns = 5, rows = 6 }) {
  return (
    <>
      {Array.from({ length: rows }).map((_, row) => (
        <tr key={row} className="admin-skeleton-row">
          {Array.from({ length: columns }).map((__, col) => (
            <td key={col}>
              <span
                className={`admin-skeleton-bar ${
                  col === 0
                    ? "w-[55%]"
                    : col === columns - 1
                      ? "ml-auto w-16"
                      : "w-[40%]"
                }`}
              />
            </td>
          ))}
        </tr>
      ))}
    </>
  );
}

/** Card grid skeleton (packages / dashboard-style). */
export function AdminCardSkeleton({ count = 3 }) {
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="admin-card space-y-4 p-5">
          <span className="admin-skeleton-bar w-[50%]" />
          <span className="admin-skeleton-bar w-[80%]" />
          <span className="admin-skeleton-bar h-8 w-[35%]" />
          <span className="admin-skeleton-bar w-full" />
          <span className="admin-skeleton-bar w-[70%]" />
          <div className="flex gap-2 pt-2">
            <span className="admin-skeleton-bar h-9 flex-1" />
            <span className="admin-skeleton-bar h-9 w-10" />
          </div>
        </div>
      ))}
    </div>
  );
}

/** Compact dashboard stat skeletons. */
export function AdminStatSkeleton({ count = 9 }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="admin-card space-y-4 p-5">
          <div className="flex items-center justify-between">
            <span className="admin-skeleton-bar h-10 w-10 !rounded-xl" />
            <span className="admin-skeleton-bar w-12" />
          </div>
          <span className="admin-skeleton-bar w-[45%]" />
          <span className="admin-skeleton-bar h-8 w-[30%]" />
        </div>
      ))}
    </div>
  );
}
