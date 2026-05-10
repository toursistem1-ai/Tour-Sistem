import React, { useState } from 'react';
import axios from 'axios';
import { generateReportPDF } from '../lib/reportUtils';
import { HistoryList } from './HistoryList';

interface PenjualanFormProps {
  user: any;
  onSuccess: () => void;
}

export function PenjualanForm({ user, onSuccess }: PenjualanFormProps) {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    produk: 'Pertalite 1',
    tanggal: new Date().toISOString().split('T')[0],
    shift: '1',
    stockAwal: 0,
    noMobilTangki: '',
    noPnbp: '',
    volSebelum: 0,
    volPnbp: 0,
    volAktual: 0,
    selisihVol: 0,
    pengeluaranDispenser: 0,
    stockTeoritis: 0,
    stockAkhirAktual: 0,
    selisih: 0,
    total: 0,
    parafSpv: '',
    catatan: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post('/api/proxy', {
        action: 'submitPenjualan',
        category: 'main', // Standard penjualan uses main sheet or its own
        payload: { ...formData, user: user.name }
      });
      onSuccess();
      alert('Data Penjualan berhasil disimpan!');
    } catch (err) {
      alert('Gagal menyimpan data.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-4xl rounded-2xl border border-border bg-surface2 p-6 shadow-2xl">
      <h2 className="mb-6 flex items-center gap-2 text-lg font-bold text-accent2">
        📊 Form Data Penjualan
      </h2>
      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="space-y-1">
            <label className="font-mono text-[10px] font-bold text-text2 uppercase">Produk ( fungsi pilihan )</label>
            <select className="w-full rounded-lg border border-border bg-surface3 px-3 py-2 text-sm text-text outline-hidden focus:border-accent2" value={formData.produk} onChange={e => setFormData({...formData, produk: e.target.value})}>
              {['Pertalite 1', 'Pertalite 2', 'Pertamax Turbo', 'Pertamax 92', 'Dexlite', 'Bio Solar'].map(p => <option key={p}>{p}</option>)}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-3">
             <div className="space-y-1">
               <label className="font-mono text-[10px] font-bold text-text2 uppercase">Tanggal</label>
               <input type="date" className="w-full rounded-lg border border-border bg-surface3 px-3 py-2 text-sm text-text outline-hidden" value={formData.tanggal} onChange={e => setFormData({...formData, tanggal: e.target.value})} />
             </div>
             <div className="space-y-1">
               <label className="font-mono text-[10px] font-bold text-text2 uppercase">Shift ( Pilihan 1, 2 dan 3 )</label>
               <select className="w-full rounded-lg border border-border bg-surface3 px-3 py-2 text-sm text-text outline-hidden" value={formData.shift} onChange={e => setFormData({...formData, shift: e.target.value})}>
                 {['1', '2', '3'].map(s => <option key={s}>{s}</option>)}
               </select>
             </div>
          </div>
          <div className="space-y-1">
            <label className="font-mono text-[10px] font-bold text-text2 uppercase">Stock Awal</label>
            <input type="number" className="w-full rounded-lg border border-border bg-surface3 px-3 py-2 text-sm" value={formData.stockAwal} onChange={e => setFormData({...formData, stockAwal: Number(e.target.value)})} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="font-mono text-[10px] font-bold text-text2 uppercase">No Mobil Tangki</label>
              <input type="text" className="w-full rounded-lg border border-border bg-surface3 px-3 py-2 text-sm" value={formData.noMobilTangki} onChange={e => setFormData({...formData, noMobilTangki: e.target.value})} />
            </div>
            <div className="space-y-1">
              <label className="font-mono text-[10px] font-bold text-text2 uppercase">No PNBP (DO)</label>
              <input type="text" className="w-full rounded-lg border border-border bg-surface3 px-3 py-2 text-sm" value={formData.noPnbp} onChange={e => setFormData({...formData, noPnbp: e.target.value})} />
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="grid grid-cols-3 gap-2">
            <div className="space-y-1">
              <label className="font-mono text-[9px] font-bold text-text2 uppercase">Vol Sebelum</label>
              <input type="number" className="w-full rounded-lg border border-border bg-surface3 px-2 py-1.5 text-xs" value={formData.volSebelum} onChange={e => setFormData({...formData, volSebelum: Number(e.target.value)})} />
            </div>
            <div className="space-y-1">
              <label className="font-mono text-[9px] font-bold text-text2 uppercase">Vol PNBP</label>
              <input type="number" className="w-full rounded-lg border border-border bg-surface3 px-2 py-1.5 text-xs" value={formData.volPnbp} onChange={e => setFormData({...formData, volPnbp: Number(e.target.value)})} />
            </div>
            <div className="space-y-1">
              <label className="font-mono text-[9px] font-bold text-text2 uppercase">Vol Aktual</label>
              <input type="number" className="w-full rounded-lg border border-border bg-surface3 px-2 py-1.5 text-xs" value={formData.volAktual} onChange={e => setFormData({...formData, volAktual: Number(e.target.value)})} />
            </div>
          </div>
          <div className="space-y-1">
            <label className="font-mono text-[10px] font-bold text-text2 uppercase">Pengeluaran Dispenser</label>
            <input type="number" className="w-full rounded-lg border border-border bg-surface3 px-3 py-2 text-sm" value={formData.pengeluaranDispenser} onChange={e => setFormData({...formData, pengeluaranDispenser: Number(e.target.value)})} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="font-mono text-[10px] font-bold text-text2 uppercase">Stock Akhir Aktual</label>
              <input type="number" className="w-full rounded-lg border border-border bg-surface3 px-3 py-2 text-sm" value={formData.stockAkhirAktual} onChange={e => setFormData({...formData, stockAkhirAktual: Number(e.target.value)})} />
            </div>
            <div className="space-y-1">
              <label className="font-mono text-[10px] font-bold text-text2 uppercase">Paraf SPV</label>
              <input type="text" className="w-full rounded-lg border border-border bg-surface3 px-3 py-2 text-sm" value={formData.parafSpv} onChange={e => setFormData({...formData, parafSpv: e.target.value})} />
            </div>
          </div>
          <div className="space-y-1">
            <label className="font-mono text-[10px] font-bold text-text2 uppercase">Catatan</label>
            <textarea className="w-full rounded-lg border border-border bg-surface3 px-3 py-2 text-sm outline-hidden" rows={2} value={formData.catatan} onChange={e => setFormData({...formData, catatan: e.target.value})} />
          </div>
        </div>

        <div className="col-span-full flex flex-col sm:flex-row gap-3">
          <button disabled={loading} type="submit" className="w-full sm:flex-1 rounded-xl bg-linear-to-br from-accent to-accent2 py-3 font-bold text-bg transition-opacity hover:opacity-90 disabled:opacity-50">
            {loading ? 'Menyimpan...' : 'SUBMIT DATA PENJUALAN'}
          </button>
          <button 
            type="button"
            onClick={() => generateReportPDF('Data Penjualan', formData, user.name)}
            className="w-full sm:w-auto rounded-xl border border-border bg-surface3 px-6 py-3 font-bold text-text hover:bg-surface2"
          >
            📥 DOWNLOAD
          </button>
        </div>
      </form>

      <HistoryList sheetName="Data Penjualan" title="Data Penjualan" user={user} />
    </div>
  );
}
