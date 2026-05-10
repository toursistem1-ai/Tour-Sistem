import React, { useState } from 'react';
import axios from 'axios';
import { HistoryList } from './HistoryList';

interface IncidentFormProps {
  user: any;
  onSuccess: () => void;
}

export function IncidentForm({ user, onSuccess }: IncidentFormProps) {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    no: '',
    namaUnit: '',
    deskripsi: '',
    tindakan: '',
    penanggungJawab: '',
    tglKerusakan: new Date().toISOString().split('T')[0],
    tglPemberitahuan: '',
    tglPerbaikan: '',
    tglSelesai: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post('/api/proxy', {
        action: 'submitIncident',
        category: 'breakdown',
        payload: { ...formData, user: user.name }
      });
      onSuccess();
      alert('Laporan breakdown berhasil dikirim!');
    } catch (err) {
      alert('Gagal mengirim laporan.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-3xl rounded-2xl border border-border bg-surface2 p-6 shadow-2xl">
      <h2 className="mb-6 text-lg font-bold text-danger flex items-center gap-2">
        ⚠️ LAPORAN BREAKDOWN UNIT
      </h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-text2 uppercase">Nama Unit</label>
            <input type="text" className="w-full rounded bg-surface3 border border-border p-2 text-sm" value={formData.namaUnit} onChange={e => setFormData({...formData, namaUnit: e.target.value})} required />
          </div>
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-text2 uppercase">Penanggung Jawab</label>
            <input type="text" className="w-full rounded bg-surface3 border border-border p-2 text-sm" value={formData.penanggungJawab} onChange={e => setFormData({...formData, penanggungJawab: e.target.value})} />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-[10px] font-bold text-text2 uppercase">Deskripsi Kerusakan</label>
          <textarea className="w-full rounded bg-surface3 border border-border p-2 text-sm h-24" value={formData.deskripsi} onChange={e => setFormData({...formData, deskripsi: e.target.value})} required />
        </div>

        <div className="space-y-1">
          <label className="text-[10px] font-bold text-text2 uppercase">Tindakan yang dilakukan</label>
          <textarea className="w-full rounded bg-surface3 border border-border p-2 text-sm h-20" value={formData.tindakan} onChange={e => setFormData({...formData, tindakan: e.target.value})} />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <div className="space-y-1">
            <label className="text-[9px] font-bold text-text2 uppercase">Tgl Kerusakan</label>
            <input type="date" className="w-full rounded bg-surface3 border border-border p-1.5 text-xs" value={formData.tglKerusakan} onChange={e => setFormData({...formData, tglKerusakan: e.target.value})} />
          </div>
          <div className="space-y-1">
            <label className="text-[9px] font-bold text-text2 uppercase">Tgl Pemberitahuan</label>
            <input type="date" className="w-full rounded bg-surface3 border border-border p-1.5 text-xs" value={formData.tglPemberitahuan} onChange={e => setFormData({...formData, tglPemberitahuan: e.target.value})} />
          </div>
          <div className="space-y-1">
            <label className="text-[9px] font-bold text-text2 uppercase">Tgl Perbaikan</label>
            <input type="date" className="w-full rounded bg-surface3 border border-border p-1.5 text-xs" value={formData.tglPerbaikan} onChange={e => setFormData({...formData, tglPerbaikan: e.target.value})} />
          </div>
          <div className="space-y-1">
            <label className="text-[9px] font-bold text-text2 uppercase">Tgl Selesai</label>
            <input type="date" className="w-full rounded bg-surface3 border border-border p-1.5 text-xs" value={formData.tglSelesai} onChange={e => setFormData({...formData, tglSelesai: e.target.value})} />
          </div>
        </div>

        <button disabled={loading} type="submit" className="w-full rounded-xl bg-danger/10 border border-danger text-danger py-3 font-bold transition-all hover:bg-danger hover:text-white">
          {loading ? 'Mengirim...' : 'KIRIM LAPORAN KERUSAKAN'}
        </button>
      </form>

      <HistoryList sheetName="breakdown" title="RIWAYAT KERUSAKAN" user={user} />
    </div>
  );
}
