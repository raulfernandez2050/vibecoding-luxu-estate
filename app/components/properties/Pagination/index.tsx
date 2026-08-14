import Link from 'next/link';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  basePath?: string;
  searchParams?: Record<string, string>;
}

function buildUrl(
  basePath: string,
  searchParams: Record<string, string>,
  page: number
): string {
  const params = new URLSearchParams({ ...searchParams, page: String(page) });
  return `${basePath}?${params.toString()}`;
}

export function Pagination({
  currentPage,
  totalPages,
  basePath = '/',
  searchParams = {},
}: PaginationProps) {
  if (totalPages <= 1) return null;

  // Generate page numbers to show (window of 5 around current page)
  const getPageNumbers = (): (number | 'ellipsis')[] => {
    const pages: (number | 'ellipsis')[] = [];
    const delta = 2;
    const left = Math.max(1, currentPage - delta);
    const right = Math.min(totalPages, currentPage + delta);

    if (left > 1) {
      pages.push(1);
      if (left > 2) pages.push('ellipsis');
    }

    for (let i = left; i <= right; i++) {
      pages.push(i);
    }

    if (right < totalPages) {
      if (right < totalPages - 1) pages.push('ellipsis');
      pages.push(totalPages);
    }

    return pages;
  };

  const pageNumbers = getPageNumbers();
  const { page: _page, ...restParams } = searchParams;

  return (
    <nav
      aria-label="Paginación de propiedades"
      className="mt-12 flex items-center justify-center gap-2"
    >
      {/* Previous */}
      {currentPage > 1 ? (
        <Link
          href={buildUrl(basePath, restParams, currentPage - 1)}
          className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white dark:bg-white/5 border border-nordic-dark/10 dark:border-white/10 text-nordic-dark dark:text-white text-sm font-medium hover:border-mosque hover:text-mosque transition-all"
        >
          <span className="material-icons text-sm">arrow_back</span>
          Prev
        </Link>
      ) : (
        <span className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white/40 dark:bg-white/5 border border-nordic-dark/5 dark:border-white/5 text-nordic-muted text-sm font-medium cursor-not-allowed opacity-50">
          <span className="material-icons text-sm">arrow_back</span>
          Prev
        </span>
      )}

      {/* Page numbers */}
      <div className="flex items-center gap-1">
        {pageNumbers.map((item, index) =>
          item === 'ellipsis' ? (
            <span
              key={`ellipsis-${index}`}
              className="w-9 h-9 flex items-center justify-center text-nordic-muted text-sm"
            >
              …
            </span>
          ) : (
            <Link
              key={item}
              href={buildUrl(basePath, restParams, item)}
              aria-current={item === currentPage ? 'page' : undefined}
              className={`w-9 h-9 flex items-center justify-center rounded-lg text-sm font-medium transition-all ${
                item === currentPage
                  ? 'bg-mosque text-white shadow-md shadow-mosque/25'
                  : 'bg-white dark:bg-white/5 border border-nordic-dark/10 dark:border-white/10 text-nordic-dark dark:text-white hover:border-mosque hover:text-mosque'
              }`}
            >
              {item}
            </Link>
          )
        )}
      </div>

      {/* Next */}
      {currentPage < totalPages ? (
        <Link
          href={buildUrl(basePath, restParams, currentPage + 1)}
          className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white dark:bg-white/5 border border-nordic-dark/10 dark:border-white/10 text-nordic-dark dark:text-white text-sm font-medium hover:border-mosque hover:text-mosque transition-all"
        >
          Next
          <span className="material-icons text-sm">arrow_forward</span>
        </Link>
      ) : (
        <span className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white/40 dark:bg-white/5 border border-nordic-dark/5 dark:border-white/5 text-nordic-muted text-sm font-medium cursor-not-allowed opacity-50">
          Next
          <span className="material-icons text-sm">arrow_forward</span>
        </span>
      )}
    </nav>
  );
}
