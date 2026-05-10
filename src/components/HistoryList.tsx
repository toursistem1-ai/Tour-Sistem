import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { generateReportPDF } from '../lib/reportUtils';

interface HistoryListProps {
  sheetName: string;
  title: string;
  user: any;
}

export function HistoryList({ sheetName, title, user }: HistoryListProps) {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchHistory = async () => {
      setLoading(true);
      try {
        const resp = await axios.post('/api/proxy', {
          action: 'getData',
          payload: { sheetName }
        });
        if (resp.data.success) {
          setData(resp.data.data);
        }
      } catch (err) {
        console.error('History load failed');
      } finally {
        setLoading(false);
      }
    };
    fetchHistory();
  }, [sheetName]);

  if (loading) return <div className="p-4 text-center text-xs animate-pulse">Memuat riwayat...</div>;
  if (!data.length) return <div className="p-4 text-center text-xs text-text3 italic">Belum ada riwayat data.</div>;

  return (
    <div className="mt-8 space-y-3">
      <h3 className="text-xs font-bold text-text3 uppercase tracking-widest pl-1">Riwayat Data Terakhir</h3>
      <div className="overflow-hidden rounded-xl border border-border bg-surface">
        <table className="w-full text-left text-xs">
          <thead className="bg-surface3 font-bold text-text2 uppercase">
            <tr>
              <th className="px-4 py-2">Waktu</th>
              <th className="px-4 py-2">Info</th>
              <th className="px-4 py-2 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {data.map((row, idx) => (
              <tr key={idx} className="hover:bg-accent/5">
                <td className="px-4 py-2 text-[10px] text-text3">
                    {new Date(row.Timestamp || Date.now()).toLocaleDateString('id-ID')}
                </td>
                <td className="px-4 py-2">
                    {row.Produk || row.Nozzle || 'Entry ' + (idx+1)}
                </td>
                <td className="px-4 py-2 text-right">
                  <button 
                    onClick={() => generateReportPDF(title, row, user.name)}
                    className="rounded-md bg-accent/10 px-2 py-1 text-[10px] font-bold text-accent hover:bg-accent hover:text-bg transition-colors"
                  >
                    DOWNLOAD PDF
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
