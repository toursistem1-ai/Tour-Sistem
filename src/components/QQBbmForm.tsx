import React, { useState } from 'react';
import axios from 'axios';
import { generateReportPDF } from '../lib/reportUtils';
import { HistoryList } from './HistoryList';

interface QQBbmFormProps {
  user: any;
  category: string;
  onSuccess: () => void;
}

export function QQBbmForm({ user, category, onSuccess }: QQBbmFormProps) {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    produk: 'Pertalite 1',
    tanggal: new Date().toISOString().split('T')[0],
    jam: new Date().toLocaleTimeString([], { hour12: false, hour: '2-digit', minute: '2-digit' }),
    densityObs: 0,
    suhuObs: 0,
    densityStd15: 0,
    tinggiAir: 0,
    jamPenerimaan: '',
    noMobilTangki: '',
    noPnbp: '',
    densityPnbpStd15: 0,
    densityObsIn: 0,
    suhuObsIn: 0,
    densityStd15In: 0,
    selisihDensity: 0,
    jamAfter: '',
    densityObsAfter: 0,
    suhuObsAfter: 0,
    densityStd15After: 0
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post('/api/proxy', {
        action: 'submitQQ',
        category,
        payload: { ...formData, user: user.name }
      });
      onSuccess();
      alert(`Data ${category.replace(/_/g, ' ')} berhasil disimpan!`);
    } catch (err) {
      alert('Gagal menyimpan data.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-4xl rounded-2xl border border-border bg-surface2 p-6 shadow-2xl">
      <h2 className="mb-6 flex items-center gap-2 text-lg font-bold text-accent3">
        🌡️ Form Data QQ BBM
      </h2>
      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Observasi Rutin */}
        <div className="space-y-4 rounded-xl border border-border bg-black/10 p-4">
          <h3 className="text-xs font-bold text-text2 uppercase tracking-widest">Observasi Harian</h3>
          <div className="grid grid-cols-2 gap-3">
             <div className="space-y-1">
               <label className="font-mono text-[9px] font-bold text-text2">Produk</label>
               <select className="w-full rounded-md border border-border bg-surface3 px-2 py-1.5 text-xs" value={formData.produk} onChange={e => setFormData({...formData, produk: e.target.value})}>
                 {['Pertalite 1', 'Pertalite 2', 'Pertamax Turbo', 'Pertamax 92', 'Dexlite', 'Bio Solar'].map(p => <option key={p}>{p}</option>)}
               </select>
             </div>
             <div className="space-y-1">
               <label className="font-mono text-[9px] font-bold text-text2">Jam</label>
               <input type="time" className="w-full rounded-md border border-border bg-surface3 px-2 py-1.5 text-xs" value={formData.jam} onChange={e => setFormData({...formData, jam: e.target.value})} />
             </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="font-mono text-[8px] font-bold text-text2">Density Observasi ( g/cm₃ )</label>
              <input type="number" step="0.0001" className="w-full rounded-md border border-border bg-surface3 px-2 py-1.5 text-xs" value={formData.densityObs} onChange={e => setFormData({...formData, densityObs: Number(e.target.value)})} />
            </div>
            <div className="space-y-1">
              <label className="font-mono text-[8px] font-bold text-text2">Suhu Observasi ⁰c</label>
              <input type="number" step="0.1" className="w-full rounded-md border border-border bg-surface3 px-2 py-1.5 text-xs" value={formData.suhuObs} onChange={e => setFormData({...formData, suhuObs: Number(e.target.value)})} />
            </div>
          </div>
          <div className="space-y-1">
            <label className="font-mono text-[8px] font-bold text-text2">Tinggi air tangki pendam (pasta air ) cm</label>
            <input type="number" step="0.1" className="w-full rounded-md border border-border bg-surface3 px-2 py-1.5 text-xs" value={formData.tinggiAir} onChange={e => setFormData({...formData, tinggiAir: Number(e.target.value)})} />
          </div>
        </div>

        {/* Penerimaan */}
        <div className="space-y-4 rounded-xl border border-border bg-black/10 p-4">
          <h3 className="text-xs font-bold text-text2 uppercase tracking-widest">Penerimaan Mobil Tangki</h3>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="font-mono text-[9px] font-bold text-text2">No.Mobil Tangki</label>
              <input type="text" className="w-full rounded-md border border-border bg-surface3 px-2 py-1.5 text-xs" value={formData.noMobilTangki} onChange={e => setFormData({...formData, noMobilTangki: e.target.value})} />
            </div>
            <div className="space-y-1">
              <label className="font-mono text-[9px] font-bold text-text2">No.PNBP</label>
              <input type="text" className="w-full rounded-md border border-border bg-surface3 px-2 py-1.5 text-xs" value={formData.noPnbp} onChange={e => setFormData({...formData, noPnbp: e.target.value})} />
            </div>
          </div>
          <div className="space-y-1">
              <label className="font-mono text-[8px] font-bold text-text2">Density std. 15⁰(TableASTM 53 g/cm₃)</label>
              <input type="number" step="0.0001" className="w-full rounded-md border border-border bg-surface3 px-2 py-1.5 text-xs" value={formData.densityPnbpStd15} onChange={e => setFormData({...formData, densityPnbpStd15: Number(e.target.value)})} />
          </div>
          <div className="grid grid-cols-3 gap-2">
            <div className="space-y-1">
              <label className="font-mono text-[7px] font-bold text-text2 leading-tight uppercase">Density Obsevasi penerimaan (g/cm₃)</label>
              <input type="number" step="0.0001" className="w-full rounded-md border border-border bg-surface3 px-1.5 py-1 text-[10px]" value={formData.densityObsIn} onChange={e => setFormData({...formData, densityObsIn: Number(e.target.value)})} />
            </div>
            <div className="space-y-1">
              <label className="font-mono text-[7px] font-bold text-text2 leading-tight uppercase">Suhu Observasi penerimaan (⁰c)</label>
              <input type="number" step="0.1" className="w-full rounded-md border border-border bg-surface3 px-1.5 py-1 text-[10px]" value={formData.suhuObsIn} onChange={e => setFormData({...formData, suhuObsIn: Number(e.target.value)})} />
            </div>
            <div className="space-y-1">
              <label className="font-mono text-[7px] font-bold text-text2 leading-tight uppercase">Density std. 15⁰ penerimaan (g/cm₃)</label>
              <input type="number" step="0.0001" className="w-full rounded-md border border-border bg-surface3 px-1.5 py-1 text-[10px]" value={formData.densityStd15In} onChange={e => setFormData({...formData, densityStd15In: Number(e.target.value)})} />
            </div>
          </div>
        </div>

        <div className="col-span-full flex flex-col sm:flex-row gap-3">
          <button disabled={loading} type="submit" className="w-full sm:flex-1 rounded-xl bg-linear-to-br from-accent to-accent3 py-3 font-bold text-bg transition-opacity hover:opacity-90 disabled:opacity-50">
            {loading ? 'Menyimpan ke Sheets...' : 'SUBMIT DATA QQ BBM'}
          </button>
          <button 
            type="button"
            onClick={() => generateReportPDF('Data QQ BBM', formData, user.name)}
            className="w-full sm:w-auto rounded-xl border border-border bg-surface3 px-6 py-3 font-bold text-text hover:bg-surface2"
          >
            📥 DOWNLOAD
          </button>
        </div>
      </form>

      <HistoryList sheetName="Data QQ BBM" title="Data QQ BBM" user={user} />
    </div>
  );
}
