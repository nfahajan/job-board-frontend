"use client";

import { useState, useMemo } from "react";
import {
  useReactTable,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  flexRender,
  createColumnHelper,
  SortingState,
  ColumnFiltersState,
} from "@tanstack/react-table";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import {
  MoreHorizontal,
  Eye,
  Edit,
  Trash2,
  Calendar,
  MapPin,
  DollarSign,
  Users,
  ChevronLeft,
  ChevronRight,
  Search,
  Filter,
} from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { Job } from "@/types";
import {
  useUpdateJobStatusMutation,
  useDeleteJobMutation,
  useGetMyJobsQuery,
} from "@/redux/features/jobApi";
import { toast } from "sonner";
import { format } from "date-fns";

interface JobsTableProps {
  data: {
    data: Job[];
    meta: {
      page: number;
      limit: number;
      total: number;
      totalPages: number;
    };
  };
  onViewJob: (job: Job) => void;
  onEditJob: (job: Job) => void;
  isLoading?: boolean;
}

type JobWithActions = Job & {
  applicationsCount: number;
  skillsCount: number;
};

const columnHelper = createColumnHelper<JobWithActions>();

export default function JobsTable({
  data,
  onViewJob,
  onEditJob,
  isLoading,
}: JobsTableProps) {
  const [sorting, setSorting] = useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [jobToDelete, setJobToDelete] = useState<Job | null>(null);

  const [updateJobStatus] = useUpdateJobStatusMutation();
  const [deleteJob] = useDeleteJobMutation();

  // Get refetch function for my jobs to ensure table updates
  const { refetch: refetchMyJobs } = useGetMyJobsQuery({
    searchTerm: "",
    isActive: undefined,
    type: "",
    page: 1,
    limit: 10,
  });

  const processedData = useMemo(() => {
    return (
      data.data?.map((job) => ({
        ...job,
        applicationsCount: job.applications?.length || 0,
        skillsCount: job.skills?.length || 0,
      })) || []
    );
  }, [data.data]);

  const columns = useMemo(
    () => [
      columnHelper.accessor("title", {
        header: "Job Title",
        cell: ({ row }) => (
          <div className="max-w-[200px]">
            <p className="font-medium text-gray-900 truncate">
              {row.getValue("title")}
            </p>
            <p className="text-sm text-gray-500 truncate">
              {row.original.company?.name}
            </p>
          </div>
        ),
      }),
      columnHelper.accessor("location", {
        header: "Location",
        cell: ({ row }) => (
          <div className="flex items-center text-sm text-gray-600">
            <MapPin className="h-4 w-4 mr-1" />
            {row.getValue("location")}
          </div>
        ),
      }),
      columnHelper.accessor("type", {
        header: "Type",
        cell: ({ row }) => {
          const type = row.getValue("type") as string;
          return (
            <Badge variant="secondary" className="text-xs">
              {type?.replace("_", " ")}
            </Badge>
          );
        },
      }),
      columnHelper.accessor("salary", {
        header: "Salary",
        cell: ({ row }) => {
          const salary = row.getValue("salary") as number;
          return salary ? (
            <div className="flex items-center text-sm text-gray-600">
              <DollarSign className="h-4 w-4 mr-1" />${salary.toLocaleString()}
            </div>
          ) : (
            <span className="text-gray-400">Not specified</span>
          );
        },
      }),
      columnHelper.accessor("isActive", {
        header: "Status",
        cell: ({ row }) => {
          const isActive = row.getValue("isActive") as boolean;
          return (
            <div className="flex items-center space-x-2">
              <Badge
                variant={isActive ? "default" : "secondary"}
                className="text-xs"
              >
                {isActive ? "Active" : "Inactive"}
              </Badge>
            </div>
          );
        },
      }),
      columnHelper.accessor("applicationsCount", {
        header: "Applications",
        cell: ({ row }) => (
          <div className="flex items-center text-sm text-gray-600">
            <Users className="h-4 w-4 mr-1" />
            {row.getValue("applicationsCount")}
          </div>
        ),
      }),
      columnHelper.accessor("expiresAt", {
        header: "Expires",
        cell: ({ row }) => {
          const expiresAt = row.getValue("expiresAt") as string;
          return expiresAt ? (
            <div className="flex items-center text-sm text-gray-600">
              <Calendar className="h-4 w-4 mr-1" />
              {format(new Date(expiresAt), "MMM dd, yyyy")}
            </div>
          ) : (
            <span className="text-gray-400">No expiry</span>
          );
        },
      }),
      columnHelper.accessor("createdAt", {
        header: "Created",
        cell: ({ row }) => {
          const createdAt = row.getValue("createdAt") as string;
          return (
            <span className="text-sm text-gray-500">
              {format(new Date(createdAt), "MMM dd, yyyy")}
            </span>
          );
        },
      }),
      columnHelper.display({
        id: "actions",
        header: "Actions",
        cell: ({ row }) => {
          const job = row.original;

          const handleDelete = () => {
            setJobToDelete(job);
            setDeleteDialogOpen(true);
          };

          return (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="h-8 w-8 p-0">
                  <span className="sr-only">Open menu</span>
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>Actions</DropdownMenuLabel>
                <DropdownMenuItem onClick={() => onViewJob(job)}>
                  <Eye className="mr-2 h-4 w-4" />
                  View Details
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => onEditJob(job)}>
                  <Edit className="mr-2 h-4 w-4" />
                  Edit Job
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onClick={handleDelete}
                  className="text-red-600"
                >
                  <Trash2 className="mr-2 h-4 w-4" />
                  Delete Job
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          );
        },
      }),
    ],
    [updateJobStatus, deleteJob, onViewJob, onEditJob]
  );

  const table = useReactTable({
    data: processedData,
    columns,
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    state: {
      sorting,
      columnFilters,
    },
    initialState: {
      pagination: {
        pageSize: 10,
      },
    },
  });

  if (isLoading) {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="h-8 bg-gray-200 rounded w-48 animate-pulse" />
          <div className="h-8 bg-gray-200 rounded w-32 animate-pulse" />
        </div>
        <div className="border rounded-md">
          <div className="h-12 bg-gray-100 animate-pulse" />
          {[...Array(5)].map((_, i) => (
            <div key={i} className="h-16 bg-white border-t animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Filters */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="relative">
            <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search jobs..."
              value={
                (table.getColumn("title")?.getFilterValue() as string) ?? ""
              }
              onChange={(event) =>
                table.getColumn("title")?.setFilterValue(event.target.value)
              }
              className="pl-8 w-[300px]"
            />
          </div>
          <Select
            value={
              (table.getColumn("isActive")?.getFilterValue() as string) ?? ""
            }
            onValueChange={(value) =>
              table
                .getColumn("isActive")
                ?.setFilterValue(value === "all" ? "" : value === "true")
            }
          >
            <SelectTrigger className="w-[150px]">
              <SelectValue placeholder="All Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="true">Active</SelectItem>
              <SelectItem value="false">Inactive</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="text-sm text-gray-500">
          {table.getFilteredRowModel().rows.length} of {data.data?.length || 0}{" "}
          jobs
        </div>
      </div>

      {/* Table */}
      <div className="border rounded-md">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <TableHead key={header.id}>
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() && "selected"}
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className="h-24 text-center"
                >
                  No jobs found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between space-x-2 py-4">
        <div className="flex-1 text-sm text-muted-foreground">
          Showing{" "}
          {table.getState().pagination.pageIndex *
            table.getState().pagination.pageSize +
            1}{" "}
          to{" "}
          {Math.min(
            (table.getState().pagination.pageIndex + 1) *
              table.getState().pagination.pageSize,
            table.getFilteredRowModel().rows.length
          )}{" "}
          of {table.getFilteredRowModel().rows.length} entries
        </div>
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => table.previousPage()}
            disabled={!table.getCanPreviousPage()}
          >
            <ChevronLeft className="h-4 w-4" />
            Previous
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => table.nextPage()}
            disabled={!table.getCanNextPage()}
          >
            Next
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the job
              "{jobToDelete?.title}" and remove all associated applications.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={async () => {
                if (!jobToDelete) return;
                try {
                  await deleteJob(jobToDelete.id).unwrap();
                  // Refetch the jobs list to ensure table updates immediately
                  refetchMyJobs();
                  toast.success("Job deleted successfully");
                  setDeleteDialogOpen(false);
                  setJobToDelete(null);
                } catch (error: any) {
                  toast.error(error?.data?.message || "Failed to delete job");
                }
              }}
              className="bg-red-600 hover:bg-red-700"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
