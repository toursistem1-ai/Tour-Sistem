import { Channel } from "./types";

export const CHANNELS: Record<string, Channel> = {
  stok: {
    id: 'stok',
    icon: '📦', cls: 'ico-stok',
    title: 'Stok Real-time', sub: '847 item aktif · 4 produk stok kritis',
    qpTitle: '📦 Input Data Stok',
    fields: [
      { id: 'q-prod', label: 'Nama Produk', type: 'text', ph: 'Contoh: Kertas A4 500 Lembar' },
      { id: 'q-qty', label: 'Jumlah', type: 'number', ph: 'Contoh: 250' },
      { id: 'q-sat', label: 'Satuan', type: 'select', opts: ['Rim', 'Pcs', 'Kardus', 'Kg', 'Liter', 'Unit'] },
      { id: 'q-lok', label: 'Lokasi Gudang', type: 'select', opts: ['Gudang A', 'Gudang B', 'Gudang C', 'Etalase'] },
      { id: 'q-ket', label: 'Keterangan', type: 'text', ph: 'Opsional' },
    ]
  },
  jual: {
    id: 'jual',
    icon: '💹', cls: 'ico-jual',
    title: 'Penjualan', sub: 'Hari ini · Target harian: Rp 29 juta',
    qpTitle: '💹 Input Data Penjualan',
    fields: [
      { id: 'q-item', label: 'Nama Produk', type: 'text', ph: 'Contoh: Printer HP LaserJet' },
      { id: 'q-qty', label: 'Qty', type: 'number', ph: '1' },
      { id: 'q-price', label: 'Harga Satuan (Rp)', type: 'number', ph: '1500000' },
      { id: 'q-cust', label: 'Nama Pelanggan', type: 'text', ph: 'Opsional' },
      { id: 'q-ch', label: 'Channel', type: 'select', opts: ['Langsung', 'Online', 'Reseller', 'Tender'] },
    ]
  },
  gedung: {
    id: 'gedung',
    icon: '🏢', cls: 'ico-gedung',
    title: 'Perawatan Gedung', sub: '3 tiket aktif · 11 selesai minggu ini',
    qpTitle: '🏢 Buat Tiket Perawatan',
    fields: [
      { id: 'q-lok', label: 'Lokasi / Ruangan', type: 'text', ph: 'Contoh: Toilet Lt. 3' },
      { id: 'q-isu', label: 'Deskripsi Masalah', type: 'text', ph: 'Contoh: AC bocor' },
      { id: 'q-pri', label: 'Prioritas', type: 'select', opts: ['Rendah', 'Sedang', 'Tinggi', 'Darurat'] },
      { id: 'q-asn', label: 'Ditugaskan ke', type: 'select', opts: ['Deni A. (Teknisi)', 'Joko P. (Teknisi)', 'Tim Fasilitas'] },
    ]
  },
  alert: {
    id: 'alert',
    icon: '🔔', cls: 'ico-alert',
    title: 'Alert & Notifikasi', sub: '4 peringatan aktif saat ini',
    qpTitle: '🔔 Buat Alert Manual',
    fields: [
      { id: 'q-type', label: 'Jenis Alert', type: 'select', opts: ['Stok Minimum', 'Kerusakan', 'Penjualan', 'Sistem', 'Lainnya'] },
      { id: 'q-msg', label: 'Pesan', type: 'text', ph: 'Deskripsikan peringatan...' },
      { id: 'q-pri', label: 'Tingkat', type: 'select', opts: ['Info', 'Peringatan', 'Kritis'] },
    ]
  },
  report: {
    id: 'report',
    icon: '📊', cls: 'ico-report',
    title: 'Laporan & Analitik', sub: 'Laporan mingguan tersedia',
    qpTitle: '📊 Generate Laporan',
    fields: [
      { id: 'q-type', label: 'Jenis Laporan', type: 'select', opts: ['Stok Mingguan', 'Penjualan Bulanan', 'Perawatan Gedung', 'Ringkasan Eksekutif'] },
      { id: 'q-from', label: 'Dari Tanggal', type: 'text', ph: '2025-01-01' },
      { id: 'q-to', label: 'Sampai Tanggal', type: 'text', ph: '2025-01-31' },
    ]
  },
  umum: {
    id: 'umum',
    icon: '👥', cls: 'ico-team',
    title: 'Umum', sub: 'Semua departemen · 4 online',
    qpTitle: '📢 Pengumuman',
    fields: [
      { id: 'q-msg', label: 'Pesan Pengumuman', type: 'text', ph: 'Tulis pengumuman...' },
    ]
  },
  aplusan: {
    id: 'aplusan',
    icon: '⛽', cls: 'ico-jual',
    title: 'Form APLUSAN', sub: 'Input data nozzle & hasil digital',
    qpTitle: '📝 Isi Form APLUSAN',
    fields: []
  },
  penjualan_data: {
    id: 'penjualan_data',
    icon: '📊', cls: 'ico-jual',
    title: 'Data Penjualan', sub: 'Input detail stock dan volume aktual',
    qpTitle: '📝 Isi Data Penjualan',
    fields: []
  },
  tera_harian: {
    id: 'tera_harian',
    icon: '🌡️', cls: 'ico-gedung',
    title: 'Tera Harian (QQ BBM)', sub: 'Input density dan observasi BBM',
    qpTitle: '📝 Isi Tera Harian',
    fields: []
  },
  genset: {
    id: 'genset',
    icon: '⚙️', cls: 'ico-gedung',
    title: 'Perawatan Genset', sub: 'Checklist perawatan mesin genset',
    qpTitle: '📝 Checklist Genset',
    fields: []
  },
  kph_tangki: {
    id: 'kph_tangki',
    icon: '🛢️', cls: 'ico-stok',
    title: 'KPH Tangki Pompa', sub: 'Kartu Perawatan Harian Tangki',
    qpTitle: '📝 Checklist KPH Tangki',
    fields: []
  },
  kph_pompa: {
    id: 'kph_pompa',
    icon: '⛽', cls: 'ico-stok',
    title: 'KPH Pompa Dorong', sub: 'Kartu Perawatan Harian Pompa',
    qpTitle: '📝 Checklist KPH Pompa',
    fields: []
  },
  riwayat_pompa: {
    id: 'riwayat_pompa',
    icon: '📜', cls: 'ico-stok',
    title: 'Riwayat Peralatan', sub: 'Kartu Riwayat Peralatan Pompa',
    qpTitle: '📝 Input Riwayat Pompa',
    fields: []
  },
  hk_toilet: {
    id: 'hk_toilet',
    icon: '🚻', cls: 'ico-gedung',
    title: 'HK Toilet', sub: 'Housekeeping Toilet',
    qpTitle: '📝 Checklist Toilet',
    fields: []
  },
  hk_taman: {
    id: 'hk_taman',
    icon: '🌳', cls: 'ico-gedung',
    title: 'HK Taman', sub: 'Housekeeping Taman',
    qpTitle: '📝 Checklist Taman',
    fields: []
  },
  hk_wudhu: {
    id: 'hk_wudhu',
    icon: '💧', cls: 'ico-gedung',
    title: 'HK Ruang Wudhu', sub: 'Housekeeping Ruang Wudhu',
    qpTitle: '📝 Checklist Ruang Wudhu',
    fields: []
  },
  hk_musholla: {
    id: 'hk_musholla',
    icon: '🕌', cls: 'ico-gedung',
    title: 'HK Musholla', sub: 'Housekeeping Musholla',
    qpTitle: '📝 Checklist Musholla',
    fields: []
  },
  hk_kantor: {
    id: 'hk_kantor',
    icon: '🏢', cls: 'ico-gedung',
    title: 'HK Kantor', sub: 'Housekeeping Kantor',
    qpTitle: '📝 Checklist Kantor',
    fields: []
  },
  hk_driveway: {
    id: 'hk_driveway',
    icon: '🚗', cls: 'ico-gedung',
    title: 'HK Driveway', sub: 'Housekeeping Driveway',
    qpTitle: '📝 Checklist Driveway',
    fields: []
  },
  sumur_pantau: {
    id: 'sumur_pantau',
    icon: '🕳️', cls: 'ico-stok',
    title: 'Sumur Pantau', sub: 'Pemeriksaan Sumur Pantau',
    qpTitle: '📝 Input Sumur Pantau',
    fields: []
  },
  breakdown: {
    id: 'breakdown',
    icon: '🛠️', cls: 'ico-alert',
    title: 'Breakdown Unit', sub: 'Laporan Kerusakan & Perbaikan',
    qpTitle: '📝 Lapor Breakdown',
    fields: []
  }
};
