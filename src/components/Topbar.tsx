import { Channel } from '../types.ts';

interface TopbarProps {
  channel: Channel;
  onToggleQuick: () => void;
  onToggleSidebar: () => void;
  onToggleRight: () => void;
  onRefresh: () => void;
}

export function Topbar({ channel, onToggleQuick, onToggleSidebar, onToggleRight, onRefresh }: TopbarProps) {
  return (
    <header className="flex h-16 items-center gap-3 border-b border-border bg-surface px-4 shrink-0">
      <button 
        onClick={onToggleSidebar}
        className="mr-1 p-1.5 text-text2 md:hidden"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
      </button>

      <div className={`flex h-8 w-8 min-w-[32px] items-center justify-center rounded-lg text-base ${channel.cls}`}>
        {channel.icon}
      </div>
      <div className="min-w-0">
        <h2 className="text-[14px] font-bold truncate">{channel.title}</h2>
        <p className="text-[10px] text-text2 truncate leading-tight">{channel.sub}</p>
      </div>
      
      <div className="ml-auto flex gap-1.5 items-center">
        <button 
          onClick={onToggleQuick}
          className="flex items-center justify-center h-9 w-9 rounded-lg border border-border bg-surface2 text-text3 md:w-auto md:px-3 md:py-1.5 md:text-xs"
        >
          <span className="text-lg md:text-sm md:mr-1.5">+</span>
          <span className="hidden md:inline">Input Data</span>
        </button>
        <button 
          onClick={onRefresh}
          className="flex items-center justify-center h-9 w-9 rounded-lg border border-accent/20 bg-accent/5 text-accent md:w-auto md:px-3 md:py-1.5 md:text-xs"
        >
          <svg className="md:mr-1.5" xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/></svg>
          <span className="hidden md:inline">Refresh</span>
        </button>
        <button 
          onClick={onToggleRight}
          className="p-1.5 text-text2 lg:hidden"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>
        </button>
      </div>
    </header>
  );
}
