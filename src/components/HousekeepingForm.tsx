import React, { useState } from 'react';
import axios from 'axios';
import { generateReportPDF } from '../lib/reportUtils';
import { HistoryList } from './HistoryList';

interface HousekeepingFormProps {
  user: any;
  category: string;
  onSuccess: () => void;
}

const HOUSEKEEPING_CONFIG: Record<string, { title: string; groups: any[] }> = {
  hk_driveway: {
    title: 'DRIVEWAY',
    groups: [
      {
        title: 'DRIVEWAY',
        items: [
          { key: 'drivewayVisual', label: 'Periksa kerusakan secara visual' },
          { key: 'drivewaySapu', label: 'Sapu daerah driveway dan sekitarnya (1)' },
          { key: 'drivewayCuci', label: 'Cuci driveway dengan sikat dan deterjen' },
        ]
      },
      {
        title: 'PULAU',
        items: [{ key: 'pulauCuci', label: 'Cuci pulau dengan sikat dan deterjen' }]
      },
      {
        title: 'KANOPI',
        items: [
          { key: 'kanopiVisual', label: 'Pemeriksaan visual kesulitan dan kebersihan' },
          { key: 'kanopiLampu', label: 'Pemeriksaan fungsi lampu (2)' },
        ]
      },
      {
        title: 'SIGNAGE',
        items: [
          { key: 'signageVisual', label: 'Pemeriksaan visual kesulitan dan kebersihan' },
          { key: 'signageLampu', label: 'Periksa lampu' },
        ]
      },
      {
        title: 'OIL',
        items: [
          { key: 'oilCheck', label: 'Periksa kedalaman dan kebersihan' },
          { key: 'oilKuras', label: 'Kuras (jika di perlukan)' },
        ]
      }
    ]
  },
  hk_toilet: {
    title: 'TOILET',
    groups: [
      {
        title: 'Fasilitas',
        items: [
          { key: 't_visual', label: 'Periksa kebersihan dan kerusakan secara visual' },
          { key: 't_fungsi', label: 'Periksa fungsi toilet, keran, pintu, lampu dan jendela' },
          { key: 't_bersih', label: 'Bersihkan toilet, wastafel, cermin' },
          { key: 't_wangi', label: 'Semprotkan pengisi ruangan' },
          { key: 't_sapu', label: 'Sapu dan lap daerah kamar kecil' },
          { key: 't_kuras', label: 'Kuras bak air (1)' },
          { key: 't_jendela', label: 'Bersihkan jendela dan pintu' },
          { key: 't_keset', label: 'Ganti dan cuci keset pintu (1)' },
        ]
      }
    ]
  },
  hk_taman: {
    title: 'TAMAN',
    groups: [
      {
        title: 'Pemeliharaan',
        items: [
          { key: 'tm_sapu', label: 'Sapu taman (1)' },
          { key: 'tm_siram', label: 'Siram taman (1)' },
          { key: 'tm_lampu', label: 'Check fungsi lampu (2)' },
        ]
      }
    ]
  },
  hk_wudhu: {
    title: 'RUANG WUDHU',
    groups: [
      {
        title: 'Fasilitas',
        items: [
          { key: 'w_visual', label: 'Periksa kebersihan dan kerusakan secara visual' },
          { key: 'w_keran', label: 'Periksa fungsi keran' },
          { key: 'w_lampu', label: 'Periksa Fungsi Lampu' },
          { key: 'w_kuras', label: 'Kuras Bak (jika masih menggunakan bak)' },
          { key: 'w_sikat', label: 'Bersihkan area wudhu dengan sikat, lap & pembersih kimia' },
          { key: 'w_wangi', label: 'Semprotkan Pengharum ruangan' },
          { key: 'w_sapu', label: 'Sapu dan lap daerah wudhu' },
          { key: 'w_jendela', label: 'Bersihkan jendela dan pintu' },
          { key: 'w_keset', label: 'Ganti dan cuci keset pintu (1)' },
        ]
      }
    ]
  },
  hk_musholla: {
    title: 'MUSHOLLA',
    groups: [
      {
        title: 'Kebersihan',
        items: [
          { key: 'm_visual', label: 'Periksa kebersihan dan kerusakan secara visual' },
          { key: 'm_fungsi', label: 'Periksa fungsi AC, pintu, lampu, dan jendela' },
          { key: 'm_wangi', label: 'Semprotkan pengisi ruangan' },
          { key: 'm_sapu', label: 'Sapu lantai daerah mushola' },
          { key: 'm_sepatu', label: 'Sapu dan lap daerah penyimpanan Sepatu' },
          { key: 'm_jendela', label: 'Bersihkan jendela' },
          { key: 'm_pintu', label: 'Bersihkan pintu' },
          { key: 'm_dinding', label: 'Bersihkan Dinding' },
          { key: 'm_keset', label: 'Ganti dan cuci keset pintu (1)' },
          { key: 'm_sajadah', label: 'Cuci Sajadah (sebulan sekali)' },
        ]
      }
    ]
  },
  hk_kantor: {
    title: 'KANTOR',
    groups: [
      {
        title: 'Harian',
        items: [
          { key: 'k_visual', label: 'Periksa kebersihan dan kerusakan secara visual' },
          { key: 'k_sapu', label: 'Sapu lantai' },
          { key: 'k_pel', label: 'Pel lantai' },
          { key: 'k_jendela', label: 'Lap jendela, kusen, dan lisplank' },
          { key: 'k_perabot', label: 'Lap perabotan kantor' },
          { key: 'k_sampah', label: 'Bersihkan tempat sampah' },
          { key: 'k_keset', label: 'Ganti cuci keset pintu (1)' },
        ]
      }
    ]
  }
};

export function HousekeepingForm({ user, category, onSuccess }: HousekeepingFormProps) {
  const config = HOUSEKEEPING_CONFIG[category] || HOUSEKEEPING_CONFIG.hk_driveway;
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<any>({
    spbu: '14.212.290',
    bulan: new Date().toLocaleString('id-ID', { month: 'long' }),
    shift: 'I',
    tanggal: new Date().toISOString().split('T')[0],
    activities: {},
    supervisor: '',
    catatan: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post('/api/proxy', {
        action: 'submitHousekeeping',
        category: category,
        payload: { ...formData, user: user.name }
      });
      onSuccess();
      alert(`Checklist ${config.title} berhasil disimpan!`);
    } catch (err) {
      alert('Gagal menyimpan data.');
    } finally {
      setLoading(false);
    }
  };

  const handleToggle = (key: string) => {
    setFormData((prev: any) => ({
      ...prev,
      activities: {
        ...prev.activities,
        [key]: !prev.activities[key]
      }
    }));
  };

  return (
    <div className="mx-auto max-w-4xl rounded-2xl border border-border bg-surface2 p-6 shadow-2xl">
      <h2 className="mb-6 flex items-center gap-2 text-lg font-bold text-accent">
        🧹 CHECKLIST HOUSEKEEPING DRIVEWAY
      </h2>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 rounded-xl border border-border bg-black/10 p-4">
          <div className="space-y-1">
            <label className="font-mono text-[9px] font-bold text-text2 uppercase">SPBU</label>
            <input type="text" className="w-full rounded-md border border-border bg-surface3 px-2 py-1.5 text-xs" value={formData.spbu} onChange={e => setFormData({...formData, spbu: e.target.value})} />
          </div>
          <div className="space-y-1">
            <label className="font-mono text-[9px] font-bold text-text2 uppercase">BULAN</label>
            <select className="w-full rounded-md border border-border bg-surface3 px-2 py-1.5 text-xs" value={formData.bulan} onChange={e => setFormData({...formData, bulan: e.target.value})}>
              {['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'].map(m => <option key={m}>{m}</option>)}
            </select>
          </div>
          <div className="space-y-1">
            <label className="font-mono text-[9px] font-bold text-text2 uppercase">SHIFT</label>
            <select className="w-full rounded-md border border-border bg-surface3 px-2 py-1.5 text-xs" value={formData.shift} onChange={e => setFormData({...formData, shift: e.target.value})}>
              <option value="I">I</option>
              <option value="II">II</option>
              <option value="I & II">I & II</option>
            </select>
          </div>
          <div className="space-y-1">
            <label className="font-mono text-[9px] font-bold text-text2 uppercase">TANGGAL</label>
            <input type="date" className="w-full rounded-md border border-border bg-surface3 px-2 py-1.5 text-xs" value={formData.tanggal} onChange={e => setFormData({...formData, tanggal: e.target.value})} />
          </div>
        </div>

        <div className="space-y-4">
          {config.groups.map(group => (
            <div key={group.title} className="overflow-hidden rounded-xl border border-border bg-surface">
              <div className="bg-surface3 px-4 py-2 text-[10px] font-bold text-text2 uppercase tracking-widest border-b border-border">
                {group.title}
              </div>
              <div className="divide-y divide-border">
                {group.items.map((item: any) => (
                  <label key={item.key} className="flex items-center justify-between px-4 py-3 hover:bg-accent/5 cursor-pointer transition-colors">
                    <span className="text-sm text-text pr-4">{item.label}</span>
                    <input 
                      type="checkbox" 
                      className="h-5 w-5 rounded border-border bg-surface3 text-accent focus:ring-accent"
                      checked={!!formData.activities[item.key]}
                      onChange={() => handleToggle(item.key)}
                    />
                  </label>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-lg bg-black/10 p-3 italic text-[10px] text-text3">
          Catatan:<br/>
          (1) Lakukan setiap hari saat sepi pengunjung / tidak beroperasi<br/>
          (2) Lakukan pada shift malam
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="font-mono text-[9px] font-bold text-text2 uppercase">Paraf Supervisor</label>
            <input type="text" className="w-full rounded-md border border-border bg-surface3 px-3 py-2 text-sm" value={formData.supervisor} onChange={e => setFormData({...formData, supervisor: e.target.value})} placeholder="Nama Supervisor..." />
          </div>
          <div className="space-y-1">
            <label className="font-mono text-[9px] font-bold text-text2 uppercase">Catatan Tambahan</label>
            <input type="text" className="w-full rounded-md border border-border bg-surface3 px-3 py-2 text-sm" value={formData.catatan} onChange={e => setFormData({...formData, catatan: e.target.value})} placeholder="Catatan jika ada..." />
          </div>
        </div>

        <div className="flex gap-3">
          <button disabled={loading} type="submit" className="flex-1 rounded-xl bg-linear-to-br from-accent to-accent2 py-3 font-bold text-bg transition-opacity hover:opacity-90 disabled:opacity-50">
            {loading ? 'Menyimpan...' : 'SUBMIT CHECKLIST'}
          </button>
          <button 
            type="button"
            onClick={() => generateReportPDF('Housekeeping Driveway', formData, user.name)}
            className="rounded-xl border border-border bg-surface3 px-6 font-bold text-text hover:bg-surface2"
          >
            📥 DOWNLOAD PDF
          </button>
        </div>
      </form>

      <HistoryList sheetName="Housekeeping Driveway" title="Housekeeping Driveway" user={user} />
    </div>
  );
}
