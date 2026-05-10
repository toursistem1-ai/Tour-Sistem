import { useState, useEffect } from 'react';
import axios from 'axios';
import { User, ChannelType, MessageData } from '../types.ts';
import { CHANNELS } from '../constants.ts';
import { Sidebar } from './Sidebar.tsx';
import { Topbar } from './Topbar.tsx';
import { ChatArea } from './ChatArea.tsx';
import { RightPanel } from './RightPanel.tsx';

interface DashboardProps {
  user: User;
  onLogout: () => void;
}

export function Dashboard({ user, onLogout }: DashboardProps) {
  const [currentCh, setCurrentCh] = useState<ChannelType>('stok');
  const [messages, setMessages] = useState<MessageData[]>([]);
  const [isQuickPanelOpen, setIsQuickPanelOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isRightPanelOpen, setIsRightPanelOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [summary, setSummary] = useState({ totalStock: 0, todaySales: 0, stockByProduct: {} as any });

  const fetchSummary = async () => {
    try {
      const res = await axios.post('/api/proxy', {
        action: 'getData',
        payload: { sheetName: 'Data Penjualan' }
      });
      if (res.data.success) {
        const data = res.data.data;
        const today = new Date().toISOString().split('T')[0];
        
        let totalStock = 0;
        let todaySales = 0;
        const products: Record<string, number> = {};
        const seenProducts = new Set();

        // Data is reversed from server (newest first)
        data.forEach((row: any) => {
          const rowDate = row.Tanggal ? new Date(row.Tanggal).toISOString().split('T')[0] : '';
          
          if (rowDate === today) {
            todaySales += Number(row['Pengeluaran Dispenser']) || 0;
          }

          if (!seenProducts.has(row.Produk)) {
            seenProducts.add(row.Produk);
            const stock = Number(row['Stock Akhir Aktual']) || 0;
            products[row.Produk] = stock;
            totalStock += stock;
          }
        });

        setSummary({ totalStock, todaySales, stockByProduct: products });
      }
    } catch (err) {
      console.error("Failed to fetch summary data", err);
    }
  };

  const fetchMessages = async (channel: ChannelType) => {
    setLoading(true);
    try {
      const res = await axios.post('/api/proxy', {
        action: 'getMessages',
        channel
      });
      if (res.data.success) {
        setMessages(res.data.messages);
      }
    } catch (err) {
      console.error("Failed to fetch messages");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMessages(currentCh);
    fetchSummary(); // Initial fetch
    const interval = setInterval(() => {
      fetchMessages(currentCh);
      fetchSummary();
    }, 5000);
    return () => clearInterval(interval);
  }, [currentCh]);

  const handleSendMessage = async (text: string, dataType = 'text', payload: any = null) => {
    try {
      const res = await axios.post('/api/proxy', {
        action: 'sendMessage',
        payload: {
          channel: currentCh,
          sender_name: user.name,
          sender_role: user.role,
          message: text,
          data_type: dataType,
          data_payload: payload
        }
      });
      if (res.data.success) {
        fetchMessages(currentCh);
      }
    } catch (err) {
      console.error("Failed to send message");
    }
  };

  return (
    <div className="flex h-screen w-full bg-bg overflow-hidden relative">
      {/* Overlay for mobile sidebar */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 z-40 bg-black/60 md:hidden" 
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      <Sidebar 
        user={user} 
        currentCh={currentCh} 
        onSelectCh={(ch) => {
          setCurrentCh(ch);
          setIsSidebarOpen(false);
        }} 
        onLogout={onLogout}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />
      
      <main className="flex flex-1 flex-col overflow-hidden w-full h-full">
        <Topbar 
          channel={CHANNELS[currentCh]} 
          onToggleQuick={() => setIsQuickPanelOpen(!isQuickPanelOpen)} 
          onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
          onToggleRight={() => setIsRightPanelOpen(!isRightPanelOpen)}
          onRefresh={() => fetchMessages(currentCh)}
        />
        
        <ChatArea 
          user={user}
          messages={messages} 
          channel={CHANNELS[currentCh]}
          isQuickOpen={isQuickPanelOpen}
          setIsQuickOpen={setIsQuickPanelOpen}
          onSend={handleSendMessage}
        />
      </main>

      <RightPanel 
        user={user} 
        summary={summary} 
        isOpen={isRightPanelOpen}
        onClose={() => setIsRightPanelOpen(false)}
      />
    </div>
  );
}
