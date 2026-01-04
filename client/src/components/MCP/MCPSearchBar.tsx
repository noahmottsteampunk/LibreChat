import React, { useState, useEffect } from 'react';
import { Search, X } from 'lucide-react';
import { useLocalize } from '~/hooks';
import { cn } from '~/utils';

interface MCPSearchBarProps {
  value: string;
  onSearch: (query: string) => void;
  className?: string;
}

const MCPSearchBar: React.FC<MCPSearchBarProps> = ({ value, onSearch, className = '' }) => {
  const localize = useLocalize();
  const [localValue, setLocalValue] = useState(value);

  useEffect(() => {
    setLocalValue(value);
  }, [value]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(localValue);
  };

  const handleClear = () => {
    setLocalValue('');
    onSearch('');
  };

  return (
    <form onSubmit={handleSubmit} className={cn('relative flex-1', className)}>
      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-text-tertiary" />
        <input
          type="text"
          value={localValue}
          onChange={(e) => setLocalValue(e.target.value)}
          placeholder="Search MCP servers..."
          className="w-full rounded-xl border border-border-light bg-surface-tertiary py-3 pl-10 pr-10 text-text-primary placeholder-text-tertiary focus:border-border-medium focus:outline-none focus:ring-2 focus:ring-border-medium"
          aria-label="Search MCP servers"
        />
        {localValue && (
          <button
            type="button"
            onClick={handleClear}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-text-tertiary hover:text-text-primary"
            aria-label="Clear search"
          >
            <X className="h-5 w-5" />
          </button>
        )}
      </div>
    </form>
  );
};

export default MCPSearchBar;
