import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface ProviderPaginationProps {
  currentPage: number;
  setCurrentPage: (page: number) => void;
  totalPages: number;
  totalItems: number;
  itemsPerPage: number;
}

export default function ProviderPagination({
  currentPage,
  setCurrentPage,
  totalPages,
  totalItems,
  itemsPerPage,
}: ProviderPaginationProps) {
  const start =
    totalItems === 0
      ? 0
      : (currentPage - 1) * itemsPerPage + 1;

  const end = Math.min(
    currentPage * itemsPerPage,
    totalItems
  );

  return (
    <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between rounded-2xl border border-slate-200/50 bg-white shadow-sm px-4 sm:px-5 py-3.5">
      <p className="text-xs sm:text-sm text-slate-600">
        Showing <span className="font-semibold text-slate-900">{start}</span> to{" "}
        <span className="font-semibold text-slate-900">{end}</span> of{" "}
        <span className="font-semibold text-slate-900">{totalItems}</span> providers
      </p>

      <div className="flex items-center gap-1">
        <Button
          variant="ghost"
          size="icon-sm"
          disabled={currentPage === 1}
          onClick={() =>
            setCurrentPage(currentPage - 1)
          }
          className="text-slate-500 disabled:opacity-40"
        >
          <ChevronLeft size={16} />
        </Button>

        {Array.from(
          { length: totalPages },
          (_, index) => (
            <Button
              key={index}
              size="icon-sm"
              variant={
                currentPage === index + 1
                  ? "default"
                  : "ghost"
              }
              className={
                currentPage === index + 1
                  ? ""
                  : "text-slate-600 hover:text-slate-900"
              }
              onClick={() =>
                setCurrentPage(index + 1)
              }
            >
              {index + 1}
            </Button>
          )
        )}

        <Button
          variant="ghost"
          size="icon-sm"
          disabled={currentPage === totalPages || totalPages === 0}
          onClick={() =>
            setCurrentPage(currentPage + 1)
          }
          className="text-slate-500 disabled:opacity-40"
        >
          <ChevronRight size={16} />
        </Button>
      </div>
    </div>
  );
}