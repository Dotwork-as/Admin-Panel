"use client";

import { useRouter } from "next/navigation";
import { useCallback, useMemo, useState } from "react";
import { toast } from "react-toastify";

import type { SortDirection } from "@/components/ui";

import { CATEGORY_OPTIONS, COMPONENTS, STATUS_OPTIONS, type DesignComponentRow } from "./data";

const PAGE_SIZE = 6;
const ALL = "all";

type SortKey = "name" | "status" | "version" | "owner" | "updatedAt";

const STATUS_ORDER: Record<DesignComponentRow["status"], number> = {
  stable: 0,
  beta: 1,
  deprecated: 2,
};

export function useComponentsTablePresenter() {
  const router = useRouter();
  const [rows, setRows] = useState<DesignComponentRow[]>(COMPONENTS);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState(ALL);
  const [status, setStatus] = useState(ALL);
  const [sortKey, setSortKey] = useState<SortKey>("updatedAt");
  const [sortDir, setSortDir] = useState<Exclude<SortDirection, null>>("desc");
  const [page, setPage] = useState(1);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const categoryOptions = useMemo(
    () => [{ label: "All categories", value: ALL }, ...CATEGORY_OPTIONS],
    [],
  );
  const statusOptions = useMemo(
    () => [{ label: "All statuses", value: ALL }, ...STATUS_OPTIONS],
    [],
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return rows.filter((row) => {
      const matchesSearch =
        !q || row.name.toLowerCase().includes(q) || row.owner.toLowerCase().includes(q);
      const matchesCategory = category === ALL || row.category === category;
      const matchesStatus = status === ALL || row.status === status;
      return matchesSearch && matchesCategory && matchesStatus;
    });
  }, [rows, search, category, status]);

  const sorted = useMemo(() => {
    const dir = sortDir === "asc" ? 1 : -1;
    return [...filtered].sort((a, b) => {
      if (sortKey === "status") return (STATUS_ORDER[a.status] - STATUS_ORDER[b.status]) * dir;
      return a[sortKey].localeCompare(b[sortKey]) * dir;
    });
  }, [filtered, sortKey, sortDir]);

  const totalPages = Math.max(1, Math.ceil(sorted.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const pageRows = useMemo(
    () => sorted.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE),
    [sorted, currentPage],
  );

  const resetPage = useCallback(() => setPage(1), []);

  const handleSearch = useCallback(
    (value: string) => {
      setSearch(value);
      resetPage();
    },
    [resetPage],
  );

  const handleCategory = useCallback(
    (value: string) => {
      setCategory(value);
      resetPage();
    },
    [resetPage],
  );

  const handleStatus = useCallback(
    (value: string) => {
      setStatus(value);
      resetPage();
    },
    [resetPage],
  );

  const toggleSort = useCallback(
    (key: SortKey) => {
      if (key === sortKey) {
        setSortDir((d) => (d === "asc" ? "desc" : "asc"));
      } else {
        setSortKey(key);
        setSortDir("asc");
      }
    },
    [sortKey],
  );

  const sortDirectionFor = useCallback(
    (key: SortKey): SortDirection => (key === sortKey ? sortDir : null),
    [sortKey, sortDir],
  );

  const clearFilters = useCallback(() => {
    setSearch("");
    setCategory(ALL);
    setStatus(ALL);
    resetPage();
  }, [resetPage]);

  const hasActiveFilters = search !== "" || category !== ALL || status !== ALL;

  const goToPrev = useCallback(() => setPage((p) => Math.max(1, p - 1)), []);
  const goToNext = useCallback(() => setPage((p) => p + 1), []);

  const toggleSelect = useCallback((id: string) => {
    setSelectedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }, []);

  const allOnPageSelected =
    pageRows.length > 0 && pageRows.every((row) => selectedIds.includes(row.id));

  const toggleSelectAllOnPage = useCallback(() => {
    setSelectedIds((prev) => {
      const pageIds = pageRows.map((row) => row.id);
      const everySelected = pageIds.every((id) => prev.includes(id));
      return everySelected
        ? prev.filter((id) => !pageIds.includes(id))
        : [...new Set([...prev, ...pageIds])];
    });
  }, [pageRows]);

  const handleDelete = useCallback((row: DesignComponentRow) => {
    setRows((prev) => prev.filter((r) => r.id !== row.id));
    setSelectedIds((prev) => prev.filter((id) => id !== row.id));
    toast.success(`Removed “${row.name}”`);
  }, []);

  const handleDeleteSelected = useCallback(() => {
    setRows((prev) => prev.filter((r) => !selectedIds.includes(r.id)));
    toast.success(`Removed ${selectedIds.length} component(s)`);
    setSelectedIds([]);
  }, [selectedIds]);

  const handleView = useCallback((row: DesignComponentRow) => {
    toast.info(`Opening “${row.name}” — viewer coming soon`);
  }, []);

  const handleEdit = useCallback((row: DesignComponentRow) => {
    toast.info(`Editing “${row.name}” — editor coming soon`);
  }, []);

  const goToCreate = useCallback(() => router.push("/design-system/create"), [router]);

  return {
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
    totalCount: sorted.length,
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
  };
}
