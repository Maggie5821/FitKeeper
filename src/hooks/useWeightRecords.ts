import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { fitkeeperApi } from '@/services/fitkeeperApi';

export type CreateWeightRecordForm = {
  weightKg: number;
  date: string;
  note?: string;
};

export const useWeightRecords = () => {
  const queryClient = useQueryClient();
  const recordsQuery = useQuery({
    queryKey: ['weightRecords'],
    queryFn: fitkeeperApi.listWeightRecords,
  });

  const createRecordMutation = useMutation({
    mutationFn: (input: CreateWeightRecordForm) => fitkeeperApi.createWeightRecord(input),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['weightRecords'] });
    },
  });

  const records = recordsQuery.data ?? [];

  return {
    records,
    latestRecord: records[0] ?? null,
    isLoading: recordsQuery.isLoading,
    createRecord: createRecordMutation.mutateAsync,
    isCreatingRecord: createRecordMutation.isPending,
  };
};
