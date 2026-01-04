import React, { useState } from 'react';
import { Label, OGDialog, OGDialogTrigger } from '@librechat/client';
import { PlugZap, Check } from 'lucide-react';
import { useGetMCPConnectionStatusQuery } from '~/data-provider/queries/mcp';
import { cn } from '~/utils';
import MCPServerDetail from './MCPServerDetail';

interface MCPServerCardProps {
  server: any;
  onSelect?: (server: any) => void;
  className?: string;
}

const MCPServerCard: React.FC<MCPServerCardProps> = ({ server, onSelect, className = '' }) => {
  const [isOpen, setIsOpen] = useState(false);
  const { data: connectionStatus } = useGetMCPConnectionStatusQuery();
  const serverName = server.mcpServerNames?.[0] || server.name;
  const isConnected = connectionStatus?.[serverName]?.connected || false;

  const handleOpenChange = (open: boolean) => {
    setIsOpen(open);
    if (open && onSelect) {
      onSelect(server);
    }
  };

  return (
    <OGDialog open={isOpen} onOpenChange={handleOpenChange}>
      <OGDialogTrigger asChild>
        <div
          className={cn(
            'group relative flex h-40 gap-4 overflow-hidden rounded-xl',
            'cursor-pointer select-none px-6 py-4',
            'bg-surface-tertiary transition-colors duration-150 hover:bg-surface-hover',
            '[&_*]:cursor-pointer',
            className,
          )}
          aria-label={`MCP Server: ${server.name}`}
          tabIndex={0}
          role="button"
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setIsOpen(true);
            }
          }}
        >
          {isConnected && (
            <div className="absolute right-4 top-3 flex items-center gap-1 rounded-md bg-green-50 px-2 py-0.5 text-xs font-medium text-green-600 dark:bg-green-950 dark:text-green-400">
              <Check className="h-3 w-3" />
              Connected
            </div>
          )}

          <div className="flex-shrink-0 self-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-surface-hover">
              <PlugZap className="h-8 w-8 text-text-secondary" />
            </div>
          </div>

          <div className="flex min-w-0 flex-1 flex-col justify-center overflow-hidden">
            <Label className="line-clamp-1 text-base font-semibold text-text-primary md:text-lg">
              {server.name}
            </Label>

            {server.description && (
              <p className="mt-1 line-clamp-2 text-sm leading-snug text-text-secondary">
                {server.description}
              </p>
            )}

            {server.tools_count && (
              <div className="mt-2 text-xs text-text-tertiary">
                {server.tools_count} {server.tools_count === 1 ? 'tool' : 'tools'} available
              </div>
            )}
          </div>
        </div>
      </OGDialogTrigger>

      <MCPServerDetail server={server} />
    </OGDialog>
  );
};

export default MCPServerCard;
