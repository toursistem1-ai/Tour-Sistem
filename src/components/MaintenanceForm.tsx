import React, { useState } from 'react';
import axios from 'axios';
import { HistoryList } from './HistoryList';

interface MaintenanceFormProps {
  user: any;
  category: 'genset' | 'kph_tangki' | 'kph_pompa' | 'riwayat_pompa';
  onSuccess: () => void;
}

export function MaintenanceForm({ user, category, onSuccess }: MaintenanceFormProps) {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<any>({
    spbu: '14.212.290',
    bulan: new Date().toLocaleString('id-ID', { month: 'long' }),
    tanggal: new Date().toISOString().split('T')[0],
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post('/api/proxy', {
        action: 'submitMaintenance',
        category,
        payload: { ...formData, user: user.name }
      });
      onSuccess();
      alert('Data pemeliharaan berhasil disimpan!');
    } catch (err) {
      alert('Gagal menyimpan data.');
    } finally {
      setLoading(false);
    }
  };

  const renderGenset = () => (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {[
          { key: 'bahanBakar', label: 'Bahan Bakar' },
          { key: 'airBaterai', label: 'Air Baterai' },
          { key: 'radiator', label: 'Radiator' },
          { key: 'oliMesin', label: 'Oli Mesin' },
          { key: 'filterMinyak', label: 'Filter Minyak' },
          { key: 'filterUdara', label: 'Filter Udara' },
          { key: 'panaskan', label: 'Panaskan Genset' },
        ].map(item => (
          <label key={item.key} className="flex items-center justify-between rounded-lg border border-border bg-surface3 p-3 touch-none select-none">
            <span className="text-sm font-medium pr-2">{item.label}</span>
            <input 
              type="checkbox" 
              checked={formData[item.key] || false} 
              onChange={e => setFormData({...formData, [item.key]: e.target.checked})}
              className="h-6 w-6 rounded text-accent"
            />
          </label>
        ))}
      </div>
      <div className="mt-4">
        <label className="block text-xs font-bold text-text2 uppercase mb-1">Catatan</label>
        <textarea 
          className="w-full rounded-lg border border-border bg-surface3 p-3 text-sm focus:border-accent outline-hidden"
          value={formData.catatan || ''}
          onChange={e => setFormData({...formData, catatan: e.target.value})}
          placeholder="Keluhan atau detail perbaikan..."
        />
      </div>
    </>
  );

  const renderKPH = () => (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1">
          <label className="text-[10px] font-bold text-text2 uppercase">Merek</label>
          <input type="text" className="w-full rounded bg-surface3 border border-border p-2 text-sm" value={formData.merek || ''} onChange={e => setFormData({...formData, merek: e.target.value})} />
        </div>
        <div className="space-y-1">
          <label className="text-[10px] font-bold text-text2 uppercase">Type</label>
          <input type="text" className="w-full rounded bg-surface3 border border-border p-2 text-sm" value={formData.type || ''} onChange={e => setFormData({...formData, type: e.target.value})} />
        </div>
      </div>
      <div className="grid grid-cols-3 gap-2">
        {['piping', 'ventValve', 'motorStp', 'mlld', 'nozzle', 'swivel', 'handClutch', 'hose', 'filter'].map(key => (
          <label key={key} className="flex items-center gap-2 rounded bg-surface3 p-2 border border-border">
            <input type="checkbox" checked={formData[key] || false} onChange={e => setFormData({...formData, [key]: e.target.checked})} />
            <span className="text-[10px] font-bold uppercase truncate">{key.replace(/([A-Z])/g, ' $1')}</span>
          </label>
        ))}
      </div>
    </div>
  );

  const renderRiwayat = () => (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1">
          <label className="text-[10px] font-bold text-text2 uppercase">Uraian</label>
          <input type="text" className="w-full rounded bg-surface3 border border-border p-2 text-sm" value={formData.uraian || ''} onChange={e => setFormData({...formData, uraian: e.target.value})} />
        </div>
        <div className="space-y-1">
          <label className="text-[10px] font-bold text-text2 uppercase">Totalisator</label>
          <input type="text" className="w-full rounded bg-surface3 border border-border p-2 text-sm" value={formData.totalisator || ''} onChange={e => setFormData({...formData, totalisator: e.target.value})} />
        </div>
      </div>
      <div className="space-y-1">
        <label className="text-[10px] font-bold text-text2 uppercase">Part yang diganti</label>
        <input type="text" className="w-full rounded bg-surface3 border border-border p-2 text-sm" value={formData.part || ''} onChange={e => setFormData({...formData, part: e.target.value})} />
      </div>
      <div className="space-y-1">
        <label className="text-[10px] font-bold text-text2 uppercase">Keterangan</label>
        <textarea className="w-full rounded bg-surface3 border border-border p-2 text-sm" value={formData.keterangan || ''} onChange={e => setFormData({...formData, keterangan: e.target.value})} />
      </div>
    </div>
  );

  return (
    <div className="mx-auto max-w-3xl rounded-none md:rounded-2xl border-x-0 md:border border-border bg-surface2 p-4 md:p-6 shadow-2xl">
      <h2 className="mb-6 text-lg font-bold text-accent uppercase">
        🛠️ {category.replace(/_/g, ' ')}
      </h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 bg-black/10 p-4 rounded-xl">
           <div>
             <label className="text-[9px] font-bold text-text2 block">SPBU</label>
             <input type="text" className="w-full bg-transparent border-b border-border text-xs py-1" value={formData.spbu} readOnly />
           </div>
           <div>
             <label className="text-[9px] font-bold text-text2 block">TANGGAL</label>
             <input type="date" className="w-full bg-transparent border-b border-border text-xs py-1" value={formData.tanggal} onChange={e => setFormData({...formData, tanggal: e.target.value})} />
           </div>
        </div>

        {category === 'genset' && renderGenset()}
        {(category === 'kph_tangki' || category === 'kph_pompa') && renderKPH()}
        {category === 'riwayat_pompa' && renderRiwayat()}

        <button disabled={loading} type="submit" className="w-full rounded-xl bg-linear-to-r from-accent to-accent2 py-3 font-bold text-bg transition-opacity hover:opacity-90">
          {loading ? 'Menyimpan...' : 'SIMPAN DATA'}
        </button>
      </form>

      <HistoryList sheetName={category} title={category.toUpperCase()} user={user} />
    </div>
  );
}
