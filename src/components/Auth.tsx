import React, { useState } from 'react';
import { motion } from 'motion/react';
import axios from 'axios';
import { User, Role } from '../types.ts';

interface AuthProps {
  onLogin: (user: User) => void;
}

export function Auth({ onLogin }: AuthProps) {
  const [tab, setTab] = useState<'login' | 'register'>('login');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    firstName: '',
    lastName: '',
    department: '',
    role: 'Operator' as Role
  });

  const roles: { id: Role; icon: string }[] = [
    { id: 'Operator', icon: '🖥️' },
    { id: 'Supervisor', icon: '👔' },
    { id: 'Teknisi', icon: '🔧' },
    { id: 'Manajer', icon: '📊' }
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (tab === 'login') {
        const res = await axios.post('/api/proxy', {
          action: 'login',
          payload: { email: formData.email, password: formData.password }
        });

        if (res.data.success) {
          onLogin(res.data.user);
        } else {
          setError(res.data.error || 'Email or password invalid');
        }
      } else {
        if (formData.password !== formData.confirmPassword) {
          setError('Passwords do not match');
          setLoading(false);
          return;
        }

        const res = await axios.post('/api/proxy', {
          action: 'register',
          payload: {
            name: `${formData.firstName} ${formData.lastName}`.trim(),
            email: formData.email,
            password: formData.password,
            role: formData.role,
            department: formData.department
          }
        });

        if (res.data.success) {
          setTab('login');
          setError('Account created! Please login.');
        } else {
          setError(res.data.error || 'Registration failed');
        }
      }
    } catch (err) {
      setError('Communication failed. Check VITE_GS_URL configuration.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden">
      {/* Background Blobs */}
      <div className="absolute top-[-100px] left-[-100px] h-[400px] w-[400px] rounded-full bg-accent/5 blur-[80px] animate-pulse" />
      <div className="absolute bottom-[-150px] right-[-150px] h-[500px] w-[500px] rounded-full bg-accent2/5 blur-[80px] animate-pulse delay-700" />
      
      {/* Grid Overlay */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.012)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.012)_1px,transparent_1px)] bg-[size:48px_48px]" />

      <div className="relative z-10 w-full max-w-[440px] px-6">
        <div className="mb-8 text-center">
          <div className="mb-3 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br from-accent to-accent2 text-2xl shadow-[0_0_40px_rgba(0,229,176,0.2)]">
            ⚡
          </div>
          <h1 className="text-2xl font-bold tracking-tight">NexaOps</h1>
          <p className="font-mono text-xs text-text2 uppercase tracking-wide">Operational Intelligence Platform</p>
        </div>

        <div className="rounded-3xl border border-border bg-surface p-7 shadow-2xl">
          <div className="mb-6 flex gap-1 rounded-xl bg-bg p-1">
            <button
              onClick={() => setTab('login')}
              className={`flex-1 rounded-lg py-2 text-sm font-medium transition-all ${tab === 'login' ? 'bg-surface2 text-text border border-border' : 'text-text2'}`}
            >
              Masuk
            </button>
            <button
              onClick={() => setTab('register')}
              className={`flex-1 rounded-lg py-2 text-sm font-medium transition-all ${tab === 'register' ? 'bg-surface2 text-text border border-border' : 'text-text2'}`}
            >
              Daftar
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className={`rounded-lg px-3 py-2 text-xs font-medium ${error.includes('created') ? 'bg-accent/10 border border-accent/20 text-accent' : 'bg-danger/10 border border-danger/20 text-danger'}`}>
                {error}
              </div>
            )}

            {tab === 'register' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-mono text-[10px] font-bold text-text2 uppercase">Nama Depan</label>
                  <input
                    type="text"
                    required
                    className="w-full rounded-lg border border-border bg-surface2 px-3 py-2 text-sm text-text placeholder-text2/30 outline-hidden focus:border-accent"
                    placeholder="Budi"
                    value={formData.firstName}
                    onChange={e => setFormData({...formData, firstName: e.target.value})}
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-mono text-[10px] font-bold text-text2 uppercase">Belakang</label>
                  <input
                    type="text"
                    className="w-full rounded-lg border border-border bg-surface2 px-3 py-2 text-sm text-text placeholder-text2/30 outline-hidden focus:border-accent"
                    placeholder="Santoso"
                    value={formData.lastName}
                    onChange={e => setFormData({...formData, lastName: e.target.value})}
                  />
                </div>
              </div>
            )}

            <div className="space-y-1">
              <label className="font-mono text-[10px] font-bold text-text2 uppercase">Email Kerja</label>
              <input
                type="email"
                required
                className="w-full rounded-lg border border-border bg-surface2 px-3 py-2 text-sm text-text placeholder-text2/30 outline-hidden focus:border-accent"
                placeholder="nama@perusahaan.com"
                value={formData.email}
                onChange={e => setFormData({...formData, email: e.target.value})}
              />
            </div>

            {tab === 'register' && (
              <>
                <div className="space-y-1">
                  <label className="font-mono text-[10px] font-bold text-text2 uppercase">Departemen</label>
                  <select
                    required
                    className="w-full rounded-lg border border-border bg-surface2 px-3 py-2 text-sm text-text outline-hidden focus:border-accent"
                    value={formData.department}
                    onChange={e => setFormData({...formData, department: e.target.value})}
                  >
                    <option value="">Pilih Departemen</option>
                    <option>Gudang & Logistik</option>
                    <option>Penjualan & Marketing</option>
                    <option>Fasilitas & Gedung</option>
                    <option>Manajemen</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <span className="font-mono text-[10px] font-bold text-text2 uppercase">Peran Akun</span>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {roles.map(r => (
                      <button
                        key={r.id}
                        type="button"
                        onClick={() => setFormData({...formData, role: r.id})}
                        className={`rounded-lg border p-2 text-center transition-all ${formData.role === r.id ? 'border-accent bg-accent/5' : 'border-border bg-surface2'}`}
                      >
                        <div className="text-lg">{r.icon}</div>
                        <div className="text-[9px] font-bold mt-1 tracking-tight">{r.id.slice(0,3)}</div>
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}

            <div className="space-y-1">
              <label className="font-mono text-[10px] font-bold text-text2 uppercase">Password</label>
              <input
                type="password"
                required
                className="w-full rounded-lg border border-border bg-surface2 px-3 py-2 text-sm text-text placeholder-text2/30 outline-hidden focus:border-accent"
                placeholder={tab === 'login' ? 'Masukkan password' : 'Min. 8 karakter'}
                value={formData.password}
                onChange={e => setFormData({...formData, password: e.target.value})}
              />
            </div>

            {tab === 'register' && (
              <div className="space-y-1">
                <label className="font-mono text-[10px] font-bold text-text2 uppercase">Konfirmasi</label>
                <input
                  type="password"
                  required
                  className="w-full rounded-lg border border-border bg-surface2 px-3 py-2 text-sm text-text placeholder-text2/30 outline-hidden focus:border-accent"
                  value={formData.confirmPassword}
                  onChange={e => setFormData({...formData, confirmPassword: e.target.value})}
                />
              </div>
            )}

            <button
              disabled={loading}
              className="relative mt-2 w-full overflow-hidden rounded-xl bg-linear-to-br from-accent to-accent2 py-3 text-sm font-bold text-bg transition-transform hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-50"
            >
              {loading ? 'Sabar ya...' : tab === 'login' ? 'Masuk ke Dashboard' : 'Buat Akun Sekarang'}
            </button>
          </form>

          <p className="mt-4 text-center text-xs text-text2">
            {tab === 'login' ? 'Belum punya akun?' : 'Sudah punya akun?'}
            <button
              onClick={() => setTab(tab === 'login' ? 'register' : 'login')}
              className="ml-1 font-semibold text-accent hover:underline"
            >
              {tab === 'login' ? 'Daftar sekarang' : 'Masuk di sini'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
