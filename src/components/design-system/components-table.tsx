"use client";

import { Badge, Button, Checkbox, Table, TableFilters } from "@/components/ui";
import { cn } from "@/lib";

import { CATEGORY_OPTIONS, FRAMEWORK_OPTIONS, STATUS_OPTIONS, STATUS_TONE, labelFor } from "./data";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  EditIcon,
  EyeIcon,
  PlusIcon,
  TrashIcon,
} from "./icons";
import { useComponentsTablePresenter } from "./use-components-table-presenter";

export function ComponentsTable() {
  const {
    pageRows,
    categoryOptions,
    statusOptions,
    search,
    category,
    status,
    handleSearch,
    handleCategory,
    handleStatus,
    toggleSort,
    sortDirectionFor,
    clearFilters,
    hasActiveFilters,
    currentPage,
    totalPages,
    totalCount,
    goToPrev,
    goToNext,
    selectedIds,
    toggleSelect,
    allOnPageSelected,
    toggleSelectAllOnPage,
    handleDelete,
    handleDeleteSelected,
    handleView,
    handleEdit,
    goToCreate,
  } = useComponentsTablePresenter();

  return (
    <div className="flex flex-col gap-4">
      <TableFilters
        onClear={clearFilters}
        showClear={hasActiveFilters}
        actions={
          <Button size="sm" onClick={goToCreate}>
            <PlusIcon width={16} height={16} />
            New component
          </Button>
        }
      >
        <TableFilters.Search
          value={search}
          onChange={handleSearch}
          placeholder="Search name or owner…"
        />
        <TableFilters.Select value={category} onChange={handleCategory} options={categoryOptions} />
        <TableFilters.Select
          value={status}
          onChange={handleStatus}
          options={statusOptions}
          className="sm:w-40"
        />
      </TableFilters>

      {selectedIds.length > 0 ? (
        <div className="flex items-center justify-between rounded-xl border border-fuchsia-400/20 bg-fuchsia-500/5 px-4 py-2.5 text-sm">
          <span className="text-zinc-300">
            <span className="font-semibold text-white">{selectedIds.length}</span> selected
          </span>
          <Button variant="outline" size="sm" onClick={handleDeleteSelected}>
            <TrashIcon width={15} height={15} />
            Delete selected
          </Button>
        </div>
      ) : null}

      <Table>
        <Table.Head>
          <Table.Row>
            <Table.HeadCell className="w-12">
              <Checkbox checked={allOnPageSelected} onChange={toggleSelectAllOnPage} />
            </Table.HeadCell>
            <Table.HeadCell
              sortable
              sortDirection={sortDirectionFor("name")}
              onSort={() => toggleSort("name")}
            >
              Component
            </Table.HeadCell>
            <Table.HeadCell>Category</Table.HeadCell>
            <Table.HeadCell
              sortable
              sortDirection={sortDirectionFor("status")}
              onSort={() => toggleSort("status")}
            >
              Status
            </Table.HeadCell>
            <Table.HeadCell
              sortable
              sortDirection={sortDirectionFor("version")}
              onSort={() => toggleSort("version")}
            >
              Version
            </Table.HeadCell>
            <Table.HeadCell>Frameworks</Table.HeadCell>
            <Table.HeadCell
              sortable
              sortDirection={sortDirectionFor("updatedAt")}
              onSort={() => toggleSort("updatedAt")}
            >
              Updated
            </Table.HeadCell>
            <Table.HeadCell className="text-right">Actions</Table.HeadCell>
          </Table.Row>
        </Table.Head>
        <Table.Body>
          {pageRows.length === 0 ? (
            <Table.Row>
              <Table.Cell colSpan={8} className="py-14 text-center text-sm text-zinc-500">
                No components match your filters.
              </Table.Cell>
            </Table.Row>
          ) : (
            pageRows.map((row) => {
              const isSelected = selectedIds.includes(row.id);
              return (
                <Table.Row key={row.id} selected={isSelected}>
                  <Table.Cell>
                    <Checkbox checked={isSelected} onChange={() => toggleSelect(row.id)} />
                  </Table.Cell>
                  <Table.Cell>
                    <div className="flex flex-col">
                      <span className="font-medium text-white">{row.name}</span>
                      <span className="text-xs text-zinc-500">{row.owner}</span>
                    </div>
                  </Table.Cell>
                  <Table.Cell className="text-zinc-300">
                    {labelFor(CATEGORY_OPTIONS, row.category)}
                  </Table.Cell>
                  <Table.Cell>
                    <Badge tone={STATUS_TONE[row.status]}>
                      {labelFor(STATUS_OPTIONS, row.status)}
                    </Badge>
                  </Table.Cell>
                  <Table.Cell className="font-mono text-xs text-zinc-400">
                    v{row.version}
                  </Table.Cell>
                  <Table.Cell>
                    <div className="flex flex-wrap gap-1">
                      {row.frameworks.map((fw) => (
                        <Badge key={fw} tone="indigo">
                          {labelFor(FRAMEWORK_OPTIONS, fw)}
                        </Badge>
                      ))}
                    </div>
                  </Table.Cell>
                  <Table.Cell className="text-xs text-zinc-400">{row.updatedAt}</Table.Cell>
                  <Table.Cell>
                    <div className="flex items-center justify-end gap-1">
                      <button
                        type="button"
                        aria-label={`View ${row.name}`}
                        onClick={() => handleView(row)}
                        className="flex h-8 w-8 items-center justify-center rounded-lg text-zinc-400 transition-colors hover:bg-white/5 hover:text-indigo-300"
                      >
                        <EyeIcon width={16} height={16} />
                      </button>
                      <button
                        type="button"
                        aria-label={`Edit ${row.name}`}
                        onClick={() => handleEdit(row)}
                        className="flex h-8 w-8 items-center justify-center rounded-lg text-zinc-400 transition-colors hover:bg-white/5 hover:text-fuchsia-300"
                      >
                        <EditIcon width={16} height={16} />
                      </button>
                      <button
                        type="button"
                        aria-label={`Delete ${row.name}`}
                        onClick={() => handleDelete(row)}
                        className="flex h-8 w-8 items-center justify-center rounded-lg text-zinc-400 transition-colors hover:bg-white/5 hover:text-rose-300"
                      >
                        <TrashIcon width={16} height={16} />
                      </button>
                    </div>
                  </Table.Cell>
                </Table.Row>
              );
            })
          )}
        </Table.Body>
      </Table>

      <div className="flex flex-col items-center justify-between gap-3 text-sm sm:flex-row">
        <span className="text-zinc-500">
          {totalCount} component{totalCount === 1 ? "" : "s"} · page {currentPage} of {totalPages}
        </span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={goToPrev}
            disabled={currentPage <= 1}
            className={cn(
              "flex h-9 items-center gap-1 rounded-lg border border-white/10 bg-white/5 px-3 text-zinc-300 transition-colors",
              "hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40",
            )}
          >
            <ChevronLeftIcon width={15} height={15} />
            Prev
          </button>
          <button
            type="button"
            onClick={goToNext}
            disabled={currentPage >= totalPages}
            className={cn(
              "flex h-9 items-center gap-1 rounded-lg border border-white/10 bg-white/5 px-3 text-zinc-300 transition-colors",
              "hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40",
            )}
          >
            Next
            <ChevronRightIcon width={15} height={15} />
          </button>
        </div>
      </div>
    </div>
  );
}
