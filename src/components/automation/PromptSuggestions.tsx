// File: src/components/automation/PromptSuggestions.tsx

import { Chip } from "@/components/ui/Chip";

interface PromptSuggestionsProps {
  suggestions: string[];
  onSelect: (suggestion: string) => void;
  disabled?: boolean;
}

export default function PromptSuggestions({
  suggestions,
  onSelect,
  disabled = false,
}: PromptSuggestionsProps) {
  return (
    <div className="space-y-3">
      <p className="r7 font-medium uppercase tracking-wider text-gray-400">
        Sugestões de exemplo
      </p>

      <div className="flex flex-wrap gap-2">
        {suggestions.map((suggestion) => (
          <button
            key={suggestion}
            type="button"
            disabled={disabled}
            onClick={() => onSelect(suggestion)}
            className="text-left transition-opacity hover:opacity-70 disabled:pointer-events-none disabled:opacity-40"
          >
            <Chip
              size="sm"
              className="h-auto whitespace-normal border border-gray-200 px-3 py-2 text-left"
            >
              {suggestion}
            </Chip>
          </button>
        ))}
      </div>
    </div>
  );
}
