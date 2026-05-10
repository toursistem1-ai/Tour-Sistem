import { User } from '../types.ts';

interface RightPanelProps {
  user: any;
  summary: {
    totalStock: number;
    todaySales: number;
    stockByProduct: Record<string, number>;
  };
  isOpen?: boolean;
  onClose?: () => void;
}

export function RightPanel({ user, summary, isOpen, onClose }: RightPanelProps) {
  const stockItems = Object.entries(summary.stockByProduct);

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-40 bg-black/60 lg:hidden" 
          onClick={onClose} 
        />
      )}

      <aside className={`
        fixed inset-y-0 right-0 z-50 flex h-full w-72 flex-col border-l border-border bg-surface transition-transform duration-300 lg:relative lg:translate-x-0 lg:w-60 lg:min-w-60 lg:flex
        ${isOpen ? 'translate-x-0' : 'translate-x-full'}
      `}>
        <div className="flex items-center justify-between border-b border-border p-4 font-bold text-xs text-text3">
          <span>📈 RINGKASAN LIVE</span>
          <button onClick={onClose} className="p-1 text-text2 lg:hidden">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
          </button>
        </div>
      <div className="flex-1 overflow-y-auto p-3 space-y-3">
        <StatCard 
          title="📦 Total Stok (Aktual)" 
          val={summary.totalStock.toLocaleString('id-ID')} 
          delta="Real-time sinkron" 
          color="text-accent" 
          progress={75} 
          pColor="bg-accent" 
          label="Sesuai Data Terbaru"
        />
        
        {stockItems.length > 0 && (
          <div className="rounded-xl border border-border bg-surface2 p-3">
            <div className="mb-2 font-mono text-[9px] font-bold text-text2 uppercase tracking-wider">
              ⛽ Stok Per Produk
            </div>
            <div className="space-y-2">
              {stockItems.map(([name, val]) => (
                <div key={name} className="flex justify-between items-center">
                  <span className="text-[10px] text-text3 truncate pr-2">{name}</span>
                  <span className="text-[10px] font-mono font-bold text-text">{val.toLocaleString('id-ID')} L</span>
                </div>
              ))}
            </div>
          </div>
        )}

        <StatCard 
          title="💹 Penjualan Hari Ini" 
          val={`L ${summary.todaySales.toLocaleString('id-ID')}`} 
          delta="Update otomatis" 
          color="text-accent2" 
          progress={60} 
          pColor="bg-accent2" 
          label="Total Dispenser"
        />
        <StatCard 
          title="🏢 Tiket Gedung" 
          val="3" 
          delta="▲ 1 tiket baru" 
          color="text-accent3" 
          progress={78} 
          pColor="bg-accent3" 
          label="Selesai minggu ini"
        />

        <div className="rounded-xl border border-border bg-surface2 p-3">
          <div className="mb-3 font-mono text-[9px] font-bold text-text2 uppercase tracking-wider">
            🟢 Online Sekarang
          </div>
          <div className="space-y-2">
            <OnlineItem name={`${user.name.split(' ')[0]} (Anda)`} role={user.role.slice(0,3)} status="online" />
            <OnlineItem name="Rina S." role="SV" status="online" />
            <OnlineItem name="Deni A." role="TK" status="online" />
            <OnlineItem name="Hendra M." role="MG" status="offline" />
          </div>
        </div>
        </div>
      </aside>
    </>
  );
}

function StatCard({ title, val, delta, color, progress, pColor, label }: any) {
  return (
    <div className="rounded-xl border border-border bg-surface2 p-3">
      <div className="mb-2 font-mono text-[9px] font-bold text-text2 uppercase tracking-wider">
        {title}
      </div>
      <div className={`text-2xl font-bold font-mono ${color}`}>{val}</div>
      <div className="mt-1 text-[9px] text-accent/80">{delta}</div>
      <div className="mt-4 space-y-1">
        <div className="flex justify-between text-[10px] text-text2">
          <span>{label}</span>
          <span>{progress}%</span>
        </div>
        <div className="h-1 w-full overflow-hidden rounded-full bg-border">
          <div className={`h-full ${pColor}`} style={{ width: `${progress}%` }} />
        </div>
      </div>
    </div>
  );
}

function OnlineItem({ name, role, status }: { name: string, role: string, status: 'online' | 'offline' }) {
  return (
    <div className="flex items-center gap-2">
      <div className={`h-1.5 w-1.5 rounded-full ${status === 'online' ? 'bg-online' : 'bg-text2/50'}`} />
      <span className="flex-1 text-[11px] text-text3 truncate">{name}</span>
      <span className="font-mono text-[9px] text-text2">{role}</span>
    </div>
  );
}
