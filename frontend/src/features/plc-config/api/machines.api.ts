import { apiFetch } from '@/lib/api-client';
import { MachinesSchema } from '../schemas/machine.schema';

const BASE = ${process.env.NEXT_PUBLIC_API_URL}/api/config/machines;

export async function getMachines() {
  const data = await apiFetch(BASE);
  return MachinesSchema.parse(data);
}

export async function saveMachines(payload: unknown) {
  return apiFetch(BASE, {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}
