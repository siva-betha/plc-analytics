import { z } from 'zod';

export const SymbolSchema = z.object({
  id: z.string(),
  name: z.string().min(1),
  dataType: z.enum(['float', 'int', 'bool', 'string']),
  unit: z.string().optional(),
});

export const ChamberSchema = z.object({
  id: z.string(),
  name: z.string(),
  symbols: z.array(SymbolSchema),
});

export const MachineSchema = z.object({
  id: z.string(),
  name: z.string(),
  ip: z.string(),
  amsNetID: z.string(),
  port: z.number(),
  status: z.string(),
  chambers: z.array(ChamberSchema),
});

export const MachinesSchema = z.array(MachineSchema);
