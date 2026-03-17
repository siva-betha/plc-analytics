'use client';

export default function MachineCard({ machine, onAddChamber }: any) {
  return (
    <div className="bg-gray-900 border border-gray-800 p-4 rounded space-y-3">

      {/* MACHINE HEADER */}
      <div className="flex justify-between items-center">
        <h2 className="font-bold">{machine.name}</h2>

        <button
          onClick={() => onAddChamber(machine.id)}
          className="text-xs bg-gray-800 px-2 py-1 rounded hover:bg-gray-700"
        >
          + Chamber
        </button>
      </div>

      {/* CHAMBERS */}
      {machine.chambers.length === 0 ? (
        <p className="text-xs text-gray-500">No chambers</p>
      ) : (
        <div className="space-y-2">
          {machine.chambers.map((c: any) => (
            <div
              key={c.id}
              className="bg-black border border-gray-800 p-2 text-sm"
            >
              {c.name}
            </div>
          ))}
        </div>
      )}

    </div>
  );
}