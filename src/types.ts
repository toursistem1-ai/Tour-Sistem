export type Role = 'Operator' | 'Supervisor' | 'Teknisi' | 'Manajer';

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  department: string;
  initials: string;
}

export type ChannelType = 
  | 'stok' | 'jual' | 'gedung' | 'alert' | 'report' | 'umum' 
  | 'aplusan' | 'penjualan_data' | 'qq_bbm' | 'hk_toilet' | 'hk_taman' 
  | 'hk_wudhu' | 'hk_musholla' | 'hk_kantor' | 'hk_driveway' 
  | 'sumur_pantau' | 'breakdown' | 'tera_harian' | 'genset' 
  | 'kph_tangki' | 'kph_pompa' | 'riwayat_pompa';

export interface MessageData {
  id: string;
  channel: ChannelType;
  sender_name: string;
  sender_role: string;
  message: string;
  data_type: 'text' | 'card' | 'alert';
  data_payload: any;
  created_at: string;
}

export interface Channel {
  id: ChannelType;
  icon: string;
  cls: string;
  title: string;
  sub: string;
  qpTitle: string;
  fields: Field[];
}

export interface Field {
  id: string;
  label: string;
  type: 'text' | 'number' | 'select';
  ph?: string;
  opts?: string[];
}
