import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { QueryKeys, dataService } from 'librechat-data-provider';

export const useGetMCPServersQuery = (options?: { search?: string }) => {
  return useQuery(
    [QueryKeys.mcpServers, options?.search],
    async () => {
      const params = new URLSearchParams();
      if (options?.search) {
        params.append('search', options.search);
      }
      const response = await dataService.get(`/api/mcp/servers?${params.toString()}`);
      return response.data?.data || [];
    },
    {
      refetchOnWindowFocus: false,
      refetchOnReconnect: false,
      staleTime: 1000 * 60 * 5, // 5 minutes
    },
  );
};

export const useConnectMCPServerMutation = () => {
  const queryClient = useQueryClient();

  return useMutation(
    async (serverName: string) => {
      const response = await dataService.post(`/api/mcp/${serverName}/reinitialize`);
      return response.data;
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries([QueryKeys.mcpServers]);
        queryClient.invalidateQueries([QueryKeys.tools]);
      },
    },
  );
};

export const useDisconnectMCPServerMutation = () => {
  const queryClient = useQueryClient();

  return useMutation(
    async (serverName: string) => {
      // TODO: Implement actual disconnect endpoint
      const response = await dataService.post(`/api/mcp/${serverName}/disconnect`);
      return response.data;
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries([QueryKeys.mcpServers]);
        queryClient.invalidateQueries([QueryKeys.tools]);
      },
    },
  );
};

export const useGetMCPConnectionStatusQuery = () => {
  return useQuery(
    [QueryKeys.mcpConnectionStatus],
    async () => {
      const response = await dataService.get('/api/mcp/connection/status');
      return response.data?.connectionStatus || {};
    },
    {
      refetchOnWindowFocus: true,
      refetchInterval: 30000, // Refetch every 30 seconds
      staleTime: 1000 * 15, // 15 seconds
    },
  );
};
