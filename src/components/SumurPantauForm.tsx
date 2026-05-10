import React, { useState } from 'react';
import axios from 'axios';
import { HistoryList } from './HistoryList';

interface SumurPantauFormProps {
  user: any;
  onSuccess: () => void;
}

export function SumurPantauForm({ user, onSuccess }: SumurPantauFormProps) {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    no: '',
    tanggal: new Date().toISOString().split('T')[0],
    sumur1: '',
    sumur2: '',
    sumur3: '',
    sumur4: '',
    sumur5: '',
    hasil: 'Sesuai',
    keterangan: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post('/api/proxy', {
        action: 'submitSumur',
        category: 'sumur_pantau',
        payload: { ...formData, user: user.name }
      });
      onSuccess();
      alert('Data Sumur Pantau berhasil disimpan!');
    } catch (err) {
      alert('Gagal menyimpan data.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-2xl rounded-2xl border border-border bg-surface2 p-6 shadow-2xl">
      <h2 className="mb-6 text-lg font-bold text-accent2 flex items-center gap-2">
        🕳️ PEMERIKSAAN SUMUR PANTAU
      </h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-bold text-text2 uppercase">Tanggal</label>
              <input type="date" className="w-full rounded bg-surface3 border border-border p-2 text-sm" value={formData.tanggal} onChange={e => setFormData({...formData, tanggal: e.target.value})} />
            </div>
          </div>
          
          <div className="rounded-xl bg-black/10 p-4 border border-border">
            <h3 className="text-xs font-bold text-text3 mb-3 uppercase tracking-tighter">Hasil Cek (Sumur 1-5)</h3>
            <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
              {[1,2,3,4,5].map(i => (
                <div key={i}>
                  <label className="text-[10px] block mb-1">S{i}</label>
                  <input 
                    type="text" 
                    placeholder="Nilai"
                    className="w-full rounded bg-surface3 border border-border p-1.5 text-xs text-center" 
                    value={(formData as any)[`sumur${i}`]} 
                    onChange={e => setFormData({...formData, [`sumur${i}`]: e.target.value})} 
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-bold text-text2 uppercase">Hasil Pantauan</label>
              <select className="w-full rounded bg-surface3 border border-border p-2 text-sm" value={formData.hasil} onChange={e => setFormData({...formData, hasil: e.target.value})}>
                <option value="Sesuai">Sesuai / Baik</option>
                <option value="Tidak Sesuai">Tidak Sesuai / Ada Bau</option>
                <option value="Critis">Kritis / Tercemar</option>
              </select>
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-text2 uppercase">Keterangan</label>
            <textarea className="w-full rounded bg-surface3 border border-border p-2 text-sm h-20" value={formData.keterangan} onChange={e => setFormData({...formData, keterangan: e.target.value})} placeholder="Detail temuan di setiap sumur..." />
          </div>
        </div>

        <button disabled={loading} type="submit" className="w-full rounded-xl bg-gradient-to-r from-accent to-accent2 py-3 font-bold text-bg hover:opacity-90">
          {loading ? 'Menyimpan...' : 'SIMPAN PEMERIKSAAN'}
        </button>
      </form>

      <HistoryList sheetName="sumur_pantau" title="RIWAYAT SUMUR PANTAU" user={user} />
    </div>
  );
}
