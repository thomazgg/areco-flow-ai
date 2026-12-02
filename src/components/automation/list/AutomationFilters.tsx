
import { Search } from "lucide-react";

import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

import type { AutomationStatus } from "@/data/automations";

type FilterType = "all" | AutomationStatus;

interface AutomationFiltersProps {
  activeFilter: FilterType;
  search: string;
  counts: Record<FilterType, number>;
  onFilterChange: (filter: FilterType) => void;
  onSearchChange: (value: string) => void;
}

const filters: { label: string; value: FilterType }[] = [
  { label: "Todas", value: "all" },
  { label: "Ativas", value: "active" },
  { label: "Pausadas", value: "paused" },
  { label: "Rascunhos", value: "draft" },
];

export default function AutomationFilters({
  activeFilter,
  search,
  counts,
  onFilterChange,
  onSearchChange,
}: AutomationFiltersProps) {
  return (
    <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
      {/* FILTERS */}
      <div className="flex flex-wrap items-center gap-1.5">
        {filters.map((filter) => {
          const isActive = activeFilter === filter.value;

          return (
            <Button
              key={filter.value}
              type="button"
              variant={isActive ? "secondary" : "outline"}
              size="sm"
              aria-pressed={isActive}
              onClick={() => onFilterChange(filter.value)}
              className={
                isActive
                  ? "bg-brand-800 text-white hover:bg-brand-700"
                  : "bg-transparent text-text hover:bg-gray-600"
              }
            >
              <span className="r7">{filter.label}</span>

              <span
                className={`r7 tabular-nums ${
                  isActive ? "text-white/70" : "text-gray-200"
                }`}
              >
                {counts[filter.value]}
              </span>
            </Button>
          );
        })}
      </div>

      {/* SEARCH */}
      <div className="relative w-full lg:max-w-xs">
        <Search
          size={16}
          className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-200"
        />

        <Input
          type="search"
          size="sm"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Buscar automação..."
          aria-label="Buscar automação"
          className="rounded-full pl-9"
        />
      </div>
    </div>
  );
}
