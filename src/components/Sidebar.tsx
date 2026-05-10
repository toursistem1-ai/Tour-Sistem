import React from 'react';
import { User, ChannelType } from '../types.ts';
import { CHANNELS } from '../constants.ts';

interface SidebarProps {
  user: User;
  currentCh: ChannelType;
  onSelectCh: (ch: ChannelType) => void;
  onLogout: () => void;
  isOpen: boolean;
  onClose: () => void;
}

export function Sidebar({ user, currentCh, onSelectCh, onLogout, isOpen, onClose }: SidebarProps) {
  const channelList = Object.values(CHANNELS).filter(ch => {
    // Access control
    if (['aplusan', 'tera_harian', 'sumur_pantau', 'breakdown'].includes(ch.id)) return true;
    if (ch.id.startsWith('hk_')) return true;
    if (['genset', 'kph_tangki', 'kph_pompa', 'riwayat_pompa'].includes(ch.id)) return true;
    if (ch.id === 'penjualan_data') return user.role !== 'Operator';
    return true;
  });

  const monitoringCh = channelList.filter(ch => ['aplusan', 'stok', 'jual', 'alert', 'tera_harian'].includes(ch.id));
  const housekeepingCh = channelList.filter(ch => ch.id.startsWith('hk_'));
  const maintenanceCh = channelList.filter(ch => ['genset', 'kph_tangki', 'kph_pompa', 'riwayat_pompa', 'sumur_pantau', 'breakdown'].includes(ch.id));
  const otherCh = channelList.filter(ch => !monitoringCh.includes(ch) && !housekeepingCh.includes(ch) && !maintenanceCh.includes(ch));

  return (
    <aside className={`
      fixed inset-y-0 left-0 z-50 flex h-full w-72 flex-col border-r border-border bg-surface transition-transform duration-300 md:relative md:translate-x-0 md:w-64 md:min-w-64
      ${isOpen ? 'translate-x-0' : '-translate-x-full'}
    `}>
      <div className="flex items-center gap-3 border-b border-border p-4">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-linear-to-br from-accent to-accent2 text-lg shadow-lg">
          ⚡
        </div>
        <div>
          <div className="text-[15px] font-bold tracking-tight">NexaOps</div>
          <div className="font-mono text-[10px] text-text2">v2.5 · LIVE</div>
        </div>
        <button onClick={onClose} className="ml-auto p-1 text-text2 md:hidden">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
        </button>
        <div className="hidden md:block ml-auto h-2 w-2 animate-pulse rounded-full bg-online shadow-[0_0_8px_var(--color-online)]" />
      </div>

      <nav className="flex-1 overflow-y-auto py-3">
        {/* Monitoring */}
        {monitoringCh.length > 0 && (
          <>
            <div className="px-4 py-2 font-mono text-[10px] font-bold tracking-widest text-text2 uppercase">Monitoring</div>
            {monitoringCh.map(ch => (
              <SidebarItem key={ch.id} ch={ch} active={currentCh === ch.id} onClick={() => onSelectCh(ch.id)} />
            ))}
          </>
        )}

        {/* Maintenance */}
        {maintenanceCh.length > 0 && (
          <>
            <div className="mt-4 px-4 py-2 font-mono text-[10px] font-bold tracking-widest text-text2 uppercase">Maintenance</div>
            {maintenanceCh.map(ch => (
              <SidebarItem key={ch.id} ch={ch} active={currentCh === ch.id} onClick={() => onSelectCh(ch.id)} />
            ))}
          </>
        )}

        {/* Housekeeping */}
        {housekeepingCh.length > 0 && (
          <>
            <div className="mt-4 px-4 py-2 font-mono text-[10px] font-bold tracking-widest text-text2 uppercase">Housekeeping</div>
            <div className="grid grid-cols-2 gap-1 px-3 py-1">
              {housekeepingCh.map(ch => (
                <button 
                  key={ch.id}
                  onClick={() => onSelectCh(ch.id)}
                  className={`rounded-md p-2 flex flex-col items-center gap-1 transition-all ${currentCh === ch.id ? 'bg-accent text-bg shadow-lg' : 'hover:bg-white/5 text-text3'}`}
                >
                  <span className="text-sm">{ch.icon}</span>
                  <span className="text-[8px] font-bold uppercase truncate w-full text-center">{ch.title.replace('HK ', '')}</span>
                </button>
              ))}
            </div>
          </>
        )}

        {/* Others */}
        {otherCh.length > 0 && (
          <>
            <div className="mt-4 px-4 py-2 font-mono text-[10px] font-bold tracking-widest text-text2 uppercase">Lainnya</div>
            {otherCh.map(ch => (
              <SidebarItem key={ch.id} ch={ch} active={currentCh === ch.id} onClick={() => onSelectCh(ch.id)} />
            ))}
          </>
        )}
      </nav>

      <footer className="flex items-center gap-3 border-t border-border p-3">
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-linear-to-br from-slate-700 to-slate-600 text-xs font-bold text-text">
          {user.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()}
        </div>
        <div className="flex-1 min-w-0">
          <div className="truncate text-xs font-bold">{user.name}</div>
          <div className="font-mono text-[9px] text-accent uppercase">{user.role}</div>
        </div>
        <button 
          onClick={onLogout}
          className="rounded-md p-1.5 text-text2 transition-colors hover:text-danger"
          title="Keluar"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/></svg>
        </button>
      </footer>
    </aside>
  );
}

function SidebarItem({ ch, active, onClick }: { ch: any, active: boolean, onClick: () => void, key?: React.Key }) {
  return (
    <button
      onClick={onClick}
      className={`flex w-full items-center gap-3 px-4 py-2.5 transition-all relative ${active ? 'bg-accent/5 border-l-4 border-accent' : 'border-l-4 border-transparent hover:bg-white/5'}`}
    >
      <div className={`flex h-8 w-8 items-center justify-center rounded-lg text-sm ${ch.cls}`}>
        {ch.icon}
      </div>
      <div className="flex flex-col items-start min-w-0">
        <span className={`text-[13px] font-medium transition-colors ${active ? 'text-text' : 'text-text3'}`}>
          {ch.title}
        </span>
        <span className="truncate text-[10px] text-text2 w-full text-left">
          {ch.sub}
        </span>
      </div>
    </button>
  );
}
