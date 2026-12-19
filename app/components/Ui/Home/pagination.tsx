import { Field, FieldLabel } from "@/components/ui/field";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { usePathname } from "next/navigation";

interface IPagination {
  name: string;
  page: number;
  pageSize: number;
  totalPage: number;
  hasPreviousPage: boolean;
  hasNextPage: boolean;
  handleClickPreviousPage: () => void;
  handleClickNextPage: () => void;
  handleSelectPageSize: (value: number | null) => void;
  handleSelectPage: (value: number | null) => void;
}

export function PaginationCard({
  name,
  page,
  hasNextPage,
  hasPreviousPage,
  pageSize,
  totalPage,
  handleClickNextPage,
  handleClickPreviousPage,
  handleSelectPage,
  handleSelectPageSize,
}: IPagination) {

  const pages = Array.from({ length: totalPage }, (_, index) => index + 1);
  
  return (
    <div className="flex items-center justify-between gap-4">
      <Field orientation="horizontal" className="w-fit">
        <FieldLabel htmlFor="select-rows-per-page">
          {" "}
          {name} per page{" "}
        </FieldLabel>
        {/* page size */}
        <Select value={pageSize} onValueChange={(e) => handleSelectPageSize(e)}>
          <SelectTrigger className="w-20" id="select-rows-per-page">
            <SelectValue />
          </SelectTrigger>
          <SelectContent align="start">
            <SelectGroup>
              <SelectItem value="5">5</SelectItem>
              <SelectItem value="10">10</SelectItem>
              <SelectItem value="25">20</SelectItem>
              <SelectItem value="50">50</SelectItem>
              <SelectItem value="100">100</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
        {/* page number */}
        <FieldLabel htmlFor="select-rows-per-page"> page </FieldLabel>

        <Select value={page} onValueChange={(e) => handleSelectPage(e)}>
          <SelectTrigger className="w-20" id="select-rows-per-page">
            <SelectValue />
          </SelectTrigger>
          <SelectContent align="start">
            <SelectGroup>
              {pages.map((p) => (
                <SelectItem value={p}>{p}</SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      </Field>
      <Pagination className="mx-0 w-auto">
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious
              onClick={handleClickPreviousPage}
              aria-disabled={!hasPreviousPage}
              className={`
                 transition-all duration-200
                 ${
                   !hasPreviousPage
                     ? "pointer-events-none cursor-not-allowed bg-gray-100 text-gray-400 opacity-50"
                     : "cursor-pointer hover:bg-primary hover:text-white"
                 }
             `}
            />
          </PaginationItem>
          <PaginationItem>
            <PaginationNext
              onClick={handleClickNextPage}
              aria-disabled={!hasNextPage}
              className={`
               transition-all duration-200
             ${
               !hasNextPage
                 ? "pointer-events-none cursor-not-allowed bg-gray-100 text-gray-400 opacity-50"
                 : "cursor-pointer hover:bg-primary hover:text-white"
             }
             `}
            />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </div>
  );
}
