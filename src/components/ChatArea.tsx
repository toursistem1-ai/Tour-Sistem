import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageData, Channel } from '../types.ts';
import { AplusanForm } from './AplusanForm.tsx';
import { PenjualanForm } from './PenjualanForm.tsx';
import { QQBbmForm } from './QQBbmForm.tsx';
import { HousekeepingForm } from './HousekeepingForm.tsx';
import { MaintenanceForm } from './MaintenanceForm.tsx';
import { IncidentForm } from './IncidentForm.tsx';
import { SumurPantauForm } from './SumurPantauForm.tsx';

interface ChatAreaProps {
  user: any;
  messages: MessageData[];
  channel: Channel;
  isQuickOpen: boolean;
  setIsQuickOpen: (open: boolean) => void;
  onSend: (text: string, type?: string, payload?: any) => void;
}

export function ChatArea({ user, messages, channel, isQuickOpen, setIsQuickOpen, onSend }: ChatAreaProps) {
  const [inputText, setInputText] = useState('');
  const [quickData, setQuickData] = useState<any>({});
  const chatEndRef = useRef<HTMLDivElement>(null);

  const isHK = channel.id.startsWith('hk_');
  const isMaintenance = ['genset', 'kph_tangki', 'kph_pompa', 'riwayat_pompa'].includes(channel.id);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleQuickSubmit = () => {
    const summary = Object.entries(quickData)
      .map(([k, v]) => `**${k}:** ${v}`)
      .join(' · ');
    onSend(`✅ Data diinput: ${summary}`, 'card', { 
      title: `Input ${channel.title}`,
      details: quickData 
    });
    setQuickData({});
    setIsQuickOpen(false);
  };

  const handleTextSend = () => {
    if (!inputText.trim()) return;
    onSend(inputText);
    setInputText('');
  };

  const renderContent = () => {
    if (channel.id === 'aplusan') return <AplusanForm user={user} onSuccess={() => setIsQuickOpen(false)} />;
    if (channel.id === 'penjualan_data') return <PenjualanForm user={user} onSuccess={() => setIsQuickOpen(false)} />;
    if (channel.id === 'qq_bbm' || channel.id === 'tera_harian') return <QQBbmForm user={user} category={channel.id} onSuccess={() => setIsQuickOpen(false)} />;
    if (isHK) return <HousekeepingForm user={user} category={channel.id} onSuccess={() => setIsQuickOpen(false)} />;
    if (isMaintenance) return <MaintenanceForm user={user} category={channel.id as any} onSuccess={() => setIsQuickOpen(false)} />;
    if (channel.id === 'breakdown') return <IncidentForm user={user} onSuccess={() => setIsQuickOpen(false)} />;
    if (channel.id === 'sumur_pantau') return <SumurPantauForm user={user} onSuccess={() => setIsQuickOpen(false)} />;

    return (
      <>
        <div className="flex-1 overflow-y-auto px-5 py-6 space-y-4">
          {messages.map((m, idx) => (
            <MessageBubble key={m.id || idx} msg={m} />
          ))}
          <div ref={chatEndRef} />
        </div>

        <div className="bg-surface border-t border-border p-4 space-y-3 shrink-0">
          <AnimatePresence>
            {isQuickOpen && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="rounded-xl border border-border bg-surface2 p-4 shadow-xl mb-2"
              >
                <h3 className="mb-3 flex items-center gap-2 font-bold text-xs text-text3">
                  {channel.icon} {channel.qpTitle}
                </h3>
                <div className={`grid gap-3 ${channel.fields.length >= 4 ? 'grid-cols-3' : 'grid-cols-2'}`}>
                  {channel.fields.map(f => (
                    <div key={f.id} className="space-y-1">
                      <label className="font-mono text-[9px] font-bold text-text2 uppercase tracking-wider">{f.label}</label>
                      {f.type === 'select' ? (
                        <select 
                          onChange={e => setQuickData({...quickData, [f.label]: e.target.value})}
                          className="w-full rounded-lg border border-border bg-surface3 px-2 py-1.5 text-xs outline-hidden focus:border-accent"
                        >
                          <option value="">Pilih...</option>
                          {f.opts?.map(o => <option key={o}>{o}</option>)}
                        </select>
                      ) : (
                        <input
                          type={f.type}
                          placeholder={f.ph}
                          onChange={e => setQuickData({...quickData, [f.label]: e.target.value})}
                          className="w-full rounded-lg border border-border bg-surface3 px-2 py-1.5 text-xs outline-hidden focus:border-accent placeholder:text2/20"
                        />
                      )}
                    </div>
                  ))}
                </div>
                <div className="mt-4 flex justify-end gap-2">
                  <button 
                    onClick={() => setIsQuickOpen(false)}
                    className="rounded-lg bg-surface3 px-4 py-1.5 text-[11px] font-bold text-text2 hover:bg-surface3/80"
                  >
                    Batal
                  </button>
                  <button 
                    onClick={handleQuickSubmit}
                    className="rounded-lg bg-accent px-4 py-1.5 text-[11px] font-bold text-bg hover:opacity-90"
                  >
                    Kirim Data
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="flex items-end gap-2 rounded-xl border border-border bg-surface2 p-2">
            <textarea
              value={inputText}
              onChange={e => setInputText(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), handleTextSend())}
              rows={1}
              placeholder="Ketik pesan atau lampirkan data..."
              className="flex-1 resize-none bg-transparent px-2 py-1.5 text-sm outline-hidden placeholder:text2/30"
            />
            <button 
              onClick={handleTextSend}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-linear-to-br from-accent to-accent2 text-bg transition-transform hover:scale-105"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="22" x2="11" y1="2" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
            </button>
          </div>
        </div>
      </>
    );
  };

  return (
    <div className="flex flex-1 flex-col overflow-hidden relative">
      <div className="flex-1 overflow-y-auto">
        <div className={['stok', 'jual', 'gedung', 'alert', 'report', 'umum'].includes(channel.id) ? 'h-full flex flex-col' : 'p-4 sm:p-6'}>
          {renderContent()}
        </div>
      </div>
    </div>
  );
}

function MessageBubble({ msg }: { msg: MessageData, key?: React.Key }) {
  const roleColors: any = {
    'Operator': 'text-accent bg-accent/10',
    'Supervisor': 'text-accent2 bg-accent2/10',
    'Teknisi': 'text-accent3 bg-accent3/10',
    'Manajer': 'text-warn bg-warn/10'
  };

  return (
    <div className="flex gap-3">
      <div className="h-8 w-8 shrink-0 rounded-full bg-slate-700 flex items-center justify-center text-[10px] font-bold">
        {msg.sender_name.slice(0, 2).toUpperCase()}
      </div>
      <div className="flex-1 min-w-0">
        <div className="mb-1 flex items-baseline gap-2">
          <span className="text-[13px] font-bold">{msg.sender_name}</span>
          <span className={`rounded-sm px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase ${roleColors[msg.sender_role] || 'bg-white/10 text-text2'}`}>
            {msg.sender_role}
          </span>
          <span className="font-mono text-[10px] text-text2">
            {new Date(msg.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </span>
        </div>
        <div className="text-[13.5px] leading-relaxed text-text3/90" dangerouslySetInnerHTML={{ __html: msg.message.replace(/\*\*(.*?)\*\*/g, '<b class="text-accent">$1</b>') }} />
        
        {msg.data_type === 'card' && msg.data_payload && (
          <div className="mt-3 max-w-sm rounded-xl border border-border bg-surface2 p-4 shadow-sm">
            <div className="mb-3 flex items-center gap-2 border-b border-border pb-2 text-xs font-bold text-accent">
              📊 {msg.data_payload.title}
            </div>
            <div className="space-y-1.5">
              {Object.entries(msg.data_payload.details).map(([k, v]: any) => (
                <div key={k} className="flex justify-between text-xs">
                  <span className="text-text2">{k}</span>
                  <span className="font-semibold text-text3">{v}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
