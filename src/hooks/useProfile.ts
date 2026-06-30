import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { fitkeeperApi } from '@/services/fitkeeperApi';
import type { CaloriePlanType } from '@/types/domain';

export type CreateProfileForm = {
  heightCm: number;
  initialWeightKg: number;
  plan: CaloriePlanType;
};

export const profileQueryKey = ['profile'] as const;

export const useProfile = () => {
  const queryClient = useQueryClient();
  const profileQuery = useQuery({
    queryKey: profileQueryKey,
    queryFn: fitkeeperApi.getProfile,
  });

  const createProfileMutation = useMutation({
    mutationFn: (input: CreateProfileForm) => fitkeeperApi.createProfile(input),
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: profileQueryKey }),
        queryClient.invalidateQueries({ queryKey: ['weightRecords'] }),
      ]);
    },
  });

  return {
    profile: profileQuery.data ?? null,
    isLoading: profileQuery.isLoading,
    createProfile: createProfileMutation.mutateAsync,
    isCreatingProfile: createProfileMutation.isPending,
  };
};
