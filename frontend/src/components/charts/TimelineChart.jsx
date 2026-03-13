'use client';

export default function TimelineChart({ timeline }) {
  if (!timeline?.length) return null;

  const colors = ['bg-indigo-500', 'bg-purple-500', 'bg-pink-500', 'bg-cyan-500', 'bg-emerald-500', 'bg-amber-500'];

  return (
    <div className="space-y-3">
      {timeline.map((phase, i) => (
        <div key={i} className="relative flex items-start gap-4">
          <div className="flex flex-col items-center">
            <div className={`w-3 h-3 rounded-full ${colors[i % colors.length]} ring-4 ring-gray-950`} />
            {i < timeline.length - 1 && <div className="w-0.5 h-full bg-white/10 mt-1" />}
          </div>
          <div className="pb-4 flex-1">
            <div className="flex items-center gap-2 mb-0.5">
              <span className="text-sm font-semibold text-white">{phase.phase || phase.name}</span>
              {(phase.duration || phase.duration_months) && <span className="text-xs text-gray-500 bg-white/5 px-2 py-0.5 rounded-full">{phase.duration || `${phase.duration_months} months`}</span>}
            </div>
            <p className="text-xs text-gray-400">{phase.description || phase.tasks?.join(', ')}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
