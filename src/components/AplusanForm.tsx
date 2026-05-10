import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { generateReportPDF } from '../lib/reportUtils';
import { HistoryList } from './HistoryList';

interface AplusanFormProps {
  user: any;
  onSuccess: () => void;
}

export function AplusanForm({ user, onSuccess }: AplusanFormProps) {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    nozzle: '1',
    bukaManual: 0,
    tutupManual: 0,
    imgBukaManual: '',
    imgTutupManual: '',
    bukaDigital: 0,
    tutupDigital: 0,
    imgBukaDigital: '',
    imgTutupDigital: '',
  });

  const [results, setResults] = useState({
    hasilManual: 0,
    hasilDigital: 0,
    selisih: 0
  });

  useEffect(() => {
    const hasilManual = formData.tutupManual - formData.bukaManual;
    const hasilDigital = formData.tutupDigital - formData.bukaDigital;
    const selisih = hasilDigital - hasilManual;
    setResults({ hasilManual, hasilDigital, selisih });
  }, [formData]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, field: string) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, [field]: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post('/api/proxy', {
        action: 'submitAplusan',
        payload: {
          ...formData,
          ...results,
          pengguna: user.name
        }
      });
      onSuccess();
      alert('Data APLUSAN berhasil disimpan ke Google Sheets!');
    } catch (err) {
      alert('Gagal mengirim data. Cek koneksi.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-2xl rounded-2xl border border-border bg-surface2 p-6 shadow-2xl">
      <h2 className="mb-6 flex items-center gap-2 text-lg font-bold text-accent">
        ⛽ Form APLUSAN
      </h2>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="font-mono text-[10px] font-bold text-text2 uppercase">NOZZLE</label>
            <select 
              className="w-full rounded-lg border border-border bg-surface3 px-3 py-2 text-sm outline-hidden focus:border-accent"
              value={formData.nozzle}
              onChange={e => setFormData({...formData, nozzle: e.target.value})}
            >
              {[1,2,3,4,5,6,7,8,9,10].map(n => <option key={n} value={n}>{n}</option>)}
            </select>
          </div>
        </div>

        {/* MANUAL SECTION */}
        <div className="rounded-xl border border-border bg-black/20 p-4">
          <h3 className="mb-4 text-xs font-bold text-text2 uppercase tracking-widest">Data Manual</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="font-mono text-[10px] font-bold text-text3 uppercase">Nomor BUKA MANUAL</label>
              <input 
                type="number" 
                className="w-full rounded-lg border border-border bg-surface3 px-3 py-2 text-sm outline-hidden focus:border-accent"
                value={formData.bukaManual}
                onChange={e => setFormData({...formData, bukaManual: Number(e.target.value)})}
              />
              <input type="file" accept="image/*" onChange={e => handleFileChange(e, 'imgBukaManual')} className="text-[10px] text-text2" />
              <label className="text-[9px] text-text2 italic block mt-1">GAMBAR ( fungsi upload gambar )</label>
            </div>
            <div className="space-y-2">
              <label className="font-mono text-[10px] font-bold text-text3 uppercase">Nomor Tutup MANUAL</label>
              <input 
                type="number" 
                className="w-full rounded-lg border border-border bg-surface3 px-3 py-2 text-sm outline-hidden focus:border-accent"
                value={formData.tutupManual}
                onChange={e => setFormData({...formData, tutupManual: Number(e.target.value)})}
              />
              <input type="file" accept="image/*" onChange={e => handleFileChange(e, 'imgTutupManual')} className="text-[10px] text-text2" />
              <label className="text-[9px] text-text2 italic block mt-1">GAMBAR ( fungsi upload gambar )</label>
            </div>
          </div>
          <div className="mt-4 flex justify-between rounded-lg bg-surface3 p-3">
            <span className="text-xs font-bold text-text2">MANUAL HASIL:</span>
            <span className="font-mono text-sm font-bold text-accent">{results.hasilManual}</span>
          </div>
        </div>

        {/* DIGITAL SECTION */}
        <div className="rounded-xl border border-border bg-black/20 p-4">
          <h3 className="mb-4 text-xs font-bold text-text2 uppercase tracking-widest">Data Digital</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="font-mono text-[10px] font-bold text-text3 uppercase">Nomor BUKA DIGITAL</label>
              <input 
                type="number" 
                className="w-full rounded-lg border border-border bg-surface3 px-3 py-2 text-sm outline-hidden focus:border-accent"
                value={formData.bukaDigital}
                onChange={e => setFormData({...formData, bukaDigital: Number(e.target.value)})}
              />
              <input type="file" accept="image/*" onChange={e => handleFileChange(e, 'imgBukaDigital')} className="text-[10px] text-text2" />
              <label className="text-[9px] text-text2 italic block mt-1">GAMBAR ( fungsi upload gambar )</label>
            </div>
            <div className="space-y-2">
              <label className="font-mono text-[10px] font-bold text-text3 uppercase">Nomor TUTUP DIGITAL</label>
              <input 
                type="number" 
                className="w-full rounded-lg border border-border bg-surface3 px-3 py-2 text-sm outline-hidden focus:border-accent"
                value={formData.tutupDigital}
                onChange={e => setFormData({...formData, tutupDigital: Number(e.target.value)})}
              />
              <input type="file" accept="image/*" onChange={e => handleFileChange(e, 'imgTutupDigital')} className="text-[10px] text-text2" />
              <label className="text-[9px] text-text2 italic block mt-1">GAMBAR ( fungsi upload gambar )</label>
            </div>
          </div>
          <div className="mt-4 flex justify-between rounded-lg bg-surface3 p-3">
            <span className="text-xs font-bold text-text2">HASIL DIGITAL:</span>
            <span className="font-mono text-sm font-bold text-accent2">{results.hasilDigital}</span>
          </div>
        </div>

        {/* TOTAL SUMMARY */}
        <div className="rounded-xl border-2 border-accent/20 bg-accent/5 p-4">
          <div className="flex items-center justify-between">
            <span className="text-sm font-bold text-text uppercase">SELISIH MANUAL DAN DIGITAL</span>
            <span className={`font-mono text-lg font-bold ${results.selisih === 0 ? 'text-accent' : 'text-danger'}`}>
              {results.selisih}
            </span>
          </div>
          <p className="mt-1 text-[10px] text-text2 italic">*) ( lakukan pengurangan pada hasil digital dan manual )</p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <button 
            type="submit"
            disabled={loading}
            className="w-full sm:flex-1 rounded-xl bg-linear-to-br from-accent to-accent2 py-3 font-bold text-bg transition-opacity hover:opacity-90 disabled:opacity-50"
          >
            {loading ? 'Menyimpan ke Sheets...' : 'SUBMIT DATA APLUSAN'}
          </button>
          
          <button 
            type="button"
            onClick={() => generateReportPDF('Form APLUSAN', { ...formData, ...results }, user.name)}
            className="w-full sm:w-auto rounded-xl border border-border bg-surface3 px-6 py-3 font-bold text-text hover:bg-surface2"
          >
            📥 DOWNLOAD PDF
          </button>
        </div>
      </form>

      <HistoryList sheetName="Form APLUSAN" title="Form APLUSAN" user={user} />
    </div>
  );
}
