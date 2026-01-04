import React from 'react';
import { useMarketplaceAgentsInfiniteQuery } from '~/data-provider';
import { PermissionBits } from 'librechat-data-provider';
import MCPServerCard from './MCPServerCard';
import { Spinner } from '@librechat/client';

interface MCPServerGridProps {
  searchQuery: string;
  onSelectServer: (server: any) => void;
  scrollElementRef: React.RefObject<HTMLDivElement>;
}

const MCPServerGrid: React.FC<MCPServerGridProps> = ({
  searchQuery,
  onSelectServer,
  scrollElementRef,
}) => {
  const { data, isLoading, error } = useMarketplaceAgentsInfiniteQuery({
    requiredPermission: PermissionBits.VIEW,
    search: searchQuery,
    limit: 20,
  });
  const servers = data?.pages.flatMap((page) => page.data) || [];

  if (isLoading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <Spinner className="h-8 w-8" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex h-64 items-center justify-center">
        <p className="text-text-secondary">Failed to load MCP servers. Please try again.</p>
      </div>
    );
  }

  if (!servers || servers.length === 0) {
    return (
      <div className="flex h-64 items-center justify-center">
        <div className="text-center">
          <h3 className="text-lg font-semibold text-text-primary">No MCP servers found</h3>
          <p className="mt-2 text-text-secondary">
            {searchQuery
              ? 'Try adjusting your search query'
              : 'No MCP servers are currently available'}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      {servers.map((server: any) => (
        <MCPServerCard key={server.id} server={server} onSelect={onSelectServer} />
      ))}
    </div>
  );
};

export default MCPServerGrid;
