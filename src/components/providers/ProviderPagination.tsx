import { Button } from "@/components/ui/button";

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
    <div className="mt-6 flex items-center justify-between">
      <p className="text-sm text-slate-500">
        Showing {start} to {end} of {totalItems} providers
      </p>

      <div className="flex gap-2">

        <Button
          variant="outline"
          disabled={currentPage === 1}
          onClick={() =>
            setCurrentPage(currentPage - 1)
          }
        >
          Previous
        </Button>

        {Array.from(
          { length: totalPages },
          (_, index) => (
            <Button
              key={index}
              variant={
                currentPage === index + 1
                  ? "default"
                  : "outline"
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
          variant="outline"
          disabled={currentPage === totalPages}
          onClick={() =>
            setCurrentPage(currentPage + 1)
          }
        >
          Next
        </Button>

      </div>
    </div>
  );
}