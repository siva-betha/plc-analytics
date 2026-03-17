'use client';

import { useQuery, useMutation } from '@tanstack/react-query';
import { getMachines, saveMachines } from '../api/machines.api';

export function useMachines() {
  return useQuery({
    queryKey: ['machines'],
    queryFn: getMachines,
  });
}

export function useSaveMachines() {
  return useMutation({
    mutationFn: saveMachines,
  });
}
