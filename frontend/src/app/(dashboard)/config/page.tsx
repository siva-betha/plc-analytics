'use client';

import { useState, useEffect } from 'react';
import MachineCard from '@/components/plc/MachineCard';

type Chamber = {
  id: string;
  name: string;
};

type Machine = {
  id: string;
  name: string;
  status: string;
  chambers: Chamber[];
};

export default function ConfigPage() {
  const [machines, setMachines] = useState<Machine[]>([]);

  const addMachine = () => {
    setMachines((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        name: `Machine ${prev.length + 1}`,
        status: 'Configured',
        chambers: [],
      },
    ]);
  };

  const addChamber = (machineId: string) => {
    setMachines((prev) =>
      prev.map((m) =>
        m.id === machineId
          ? {
            ...m,
            chambers: [
              ...m.chambers,
              {
                id: crypto.randomUUID(),
                name: `Chamber ${m.chambers.length + 1}`,
              },
            ],
          }
          : m
      )
    );
  };

  useEffect(() => {
    const saved = localStorage.getItem('plc_draft');
    if (saved) setMachines(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem('plc_draft', JSON.stringify(machines));
  }, [machines]);

  return (
    <div className="min-h-screen bg-[#0a0a0c] text-gray-100">

      {/* HEADER */}
      <header className="sticky top-0 z-10 border-b border-gray-800 p-4 flex justify-between">
        <h1 className="font-bold">PLC CONFIG</h1>

        <button
          onClick={addMachine}
          className="px-4 py-2 bg-blue-600 rounded hover:bg-blue-500"
        >
          ADD UNIT
        </button>
      </header>

      {/* CONTENT */}
      <div className="p-6 space-y-4">
        {machines.length === 0 ? (
          <p className="text-gray-500">No machines</p>
        ) : (
          machines.map((m) => (
            <MachineCard
              key={m.id}
              machine={m}
              onAddChamber={addChamber}
            />
          ))
        )}
      </div>
    </div>
  );
}