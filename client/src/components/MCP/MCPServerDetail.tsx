import React, { useState } from 'react';
import {
  OGDialogContent,
  OGDialogHeader,
  OGDialogTitle,
  OGDialogDescription,
  Button,
  Spinner,
} from '@librechat/client';
import { PlugZap, CheckCircle2, XCircle } from 'lucide-react';
import { useLocalize } from '~/hooks';
import { useConnectMCPServerMutation, useDisconnectMCPServerMutation, useGetMCPConnectionStatusQuery } from '~/data-provider/queries/mcp';
import MCPConfigDialog from './MCPConfigDialog';

interface MCPServerDetailProps {
  server: any;
}

const MCPServerDetail: React.FC<MCPServerDetailProps> = ({
  server,
}) => {
  const localize = useLocalize();
  const [showConfigDialog, setShowConfigDialog] = useState(false);
  const { data: connectionStatus } = useGetMCPConnectionStatusQuery();
  const connectMutation = useConnectMCPServerMutation();
  const disconnectMutation = useDisconnectMCPServerMutation();

  const serverName = server.mcpServerNames?.[0] || server.name;
  const isConnected = connectionStatus?.[serverName]?.connected || false;

  const handleConnect = async () => {
    if (server.requires_config) {
      setShowConfigDialog(true);
      return;
    }

    try {
      await connectMutation.mutateAsync(serverName);
    } catch (error) {
      console.error('Failed to connect to MCP server:', error);
    }
  };

  const handleDisconnect = async () => {
    try {
      await disconnectMutation.mutateAsync(serverName);
    } catch (error) {
      console.error('Failed to disconnect from MCP server:', error);
    }
  };

  return (
    <>
      <OGDialogContent className="max-w-2xl">
        <OGDialogHeader>
          <div className="flex items-start gap-4">
            <div className="flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-full bg-surface-hover">
              <PlugZap className="h-8 w-8 text-text-secondary" />
            </div>
            <div className="flex-1">
              <OGDialogTitle className="text-2xl">{server.name}</OGDialogTitle>
              {server.description && (
                <OGDialogDescription className="mt-2 text-text-secondary">
                  {server.description}
                </OGDialogDescription>
              )}
            </div>
          </div>
        </OGDialogHeader>

        <div className="mt-6 space-y-6">
          <div className="flex items-center justify-between rounded-lg bg-surface-tertiary p-4">
            <div className="flex items-center gap-2">
              {isConnected ? (
                <>
                  <CheckCircle2 className="h-5 w-5 text-green-500" />
                  <span className="font-medium text-text-primary">Connected</span>
                </>
              ) : (
                <>
                  <XCircle className="h-5 w-5 text-text-tertiary" />
                  <span className="font-medium text-text-secondary">Not connected</span>
                </>
              )}
            </div>

            <Button
              onClick={isConnected ? handleDisconnect : handleConnect}
              disabled={connectMutation.isLoading || disconnectMutation.isLoading}
              variant={isConnected ? 'outline' : 'submit'}
            >
              {(connectMutation.isLoading || disconnectMutation.isLoading) ? (
                <>
                  <Spinner className="mr-2 h-4 w-4" />
                  {isConnected ? 'Disconnecting...' : 'Connecting...'}
                </>
              ) : isConnected ? (
                'Disconnect'
              ) : (
                'Connect'
              )}
            </Button>
          </div>

          {server.tools && server.tools.length > 0 && (
            <div>
              <h3 className="mb-3 text-lg font-semibold text-text-primary">Available Tools</h3>
              <div className="space-y-2">
                {server.tools.map((tool: any, index: number) => (
                  <div
                    key={index}
                    className="rounded-lg border border-border-light bg-surface-tertiary p-3"
                  >
                    <div className="font-medium text-text-primary">{tool.name}</div>
                    {tool.description && (
                      <div className="mt-1 text-sm text-text-secondary">{tool.description}</div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {server.connection_url && (
            <div>
              <h3 className="mb-2 text-sm font-semibold text-text-primary">Connection URL</h3>
              <code className="block rounded bg-surface-tertiary p-2 text-sm text-text-secondary">
                {server.connection_url}
              </code>
            </div>
          )}
        </div>
      </OGDialogContent>

      {showConfigDialog && server.requires_config && (
        <MCPConfigDialog
          isOpen={showConfigDialog}
          onOpenChange={setShowConfigDialog}
          serverName={server.name}
          fieldsSchema={server.config_schema || {}}
          initialValues={{}}
          onSave={(values) => {
            console.log('Config saved:', values);
            setShowConfigDialog(false);
            handleConnect();
          }}
        />
      )}
    </>
  );
};

export default MCPServerDetail;
