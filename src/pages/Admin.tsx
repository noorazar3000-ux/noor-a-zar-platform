import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { db, auth as firebaseAuth } from '../firebase/config'; // Preserve your locked config
import { 
  signInWithEmailAndPassword 
} from 'firebase/auth'; 
import { 
  collection, 
  query, 
  orderBy, 
  onSnapshot, 
  doc, 
  deleteDoc, 
  getDocs, 
  where, 
  addDoc, 
  serverTimestamp,
  updateDoc 
} from 'firebase/firestore';
import { motion, AnimatePresence } from 'framer-motion';
import Card from '../components/Card';

interface PaymentRecord {
  id: string;
  mobile: string;
  tid: string;
  screenshot: string;
  ticketID: string;
  status: string;
  createdAt: any;
}

const Admin = () => {
  const navigate = useNavigate();
  const [payments, setPayments] = useState<PaymentRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [drawLoading, setDrawLoading] = useState(false);

  // 🔐 LOCKED: Security Protocol (Kept exactly as requested)
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [passInput, setPassInput] = useState('');
  const ADMIN_PASSWORD = "noorazaradmin"; 

  useEffect(() => {
    // Session Recovery Logic
    const authSession = sessionStorage.getItem('nz_admin_session');
    if (authSession === 'active') {
      setIsAuthenticated(true);
    }

    // Real-time Ledger Synchronization
    const pCollection = collection(db, 'payments');
    const q = query(pCollection, orderBy('createdAt', 'desc'));

    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const pData: PaymentRecord[] = [];
      querySnapshot.forEach((doc) => {
        pData.push({ id: doc.id, ...doc.data() } as PaymentRecord);
      });
      setPayments(pData);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (passInput === ADMIN_PASSWORD) {
      try {
        // Locked Firebase Credential Logic
        await signInWithEmailAndPassword(firebaseAuth, "admin@noorazar.com", "Pakistan47");
        setIsAuthenticated(true);
        sessionStorage.setItem('nz_admin_session', 'active');
      } catch (error: any) {
        alert("🔒 Auth Failed: Encryption Key Mismatch.");
      }
    } else {
      alert("❌ Unauthorized Access Attempt.");
      setPassInput('');
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem('nz_admin_session');
    setIsAuthenticated(false);
    navigate('/'); // Smooth redirect instead of reload
  };

  const runLuckyDraw = async () => {
    const prizeName = window.prompt("Enter Prize Name for this Draw:");
    if (!prizeName) return;
    if (!window.confirm(`Execute Randomized Selection for "${prizeName}"?`)) return;

    try {
      setDrawLoading(true);
      const q = query(collection(db, 'payments'), where('status', '==', 'verified'));
      const querySnapshot = await getDocs(q);
      const pool: any[] = [];
      querySnapshot.forEach((doc) => pool.push({ id: doc.id, ...doc.data() }));

      if (pool.length === 0) {
        alert("No verified tickets in pool!");
        return;
      }

      // 🎰 Randomized Selection Algorithm
      const winner = pool[Math.floor(Math.random() * pool.length)];
      
      await addDoc(collection(db, 'winners'), {
        mobile: winner.mobile,
        ticketID: winner.ticketID,
        prize: prizeName,
        drawDate: serverTimestamp(),
      });

      alert(`🎉 COMMAND SUCCESS: Winner ${winner.ticketID} pushed to Hall of Fame.`);
    } catch (error: any) {
      alert("System Error: " + error.message);
    } finally {
      setDrawLoading(false);
    }
  };

  const toggleVerification = async (id: string, currentStatus: string) => {
    const newStatus = currentStatus === 'verified' ? 'processing' : 'verified';
    const paymentRef = doc(db, 'payments', id);
    await updateDoc(paymentRef, { status: newStatus });
  };

  const exportToExcel = () => {
    const headers = ["User Mobile,Ticket ID,TID,Status,Date\n"];
    const rows = payments.map(p => `${p.mobile},${p.ticketID},${p.tid},${p.status},${p.createdAt?.toDate ? p.createdAt.toDate().toISOString() : 'Recent'}\n`);
    const csvData = new Blob([headers + rows.join("")], { type: 'text/csv' });
    const csvUrl = URL.createObjectURL(csvData);
    const link = document.createElement('a');
    link.href = csvUrl;
    link.download = `NZ_Ledger_Snapshot_${new Date().toLocaleDateString()}.csv`;
    link.click();
  };

  const handleDelete = async (id: string) => {
    if (window.confirm("PERMANENTLY PURGE THIS RECORD FROM LEDGER?")) {
      await deleteDoc(doc(db, 'payments', id));
    }
  };

  const filteredPayments = payments.filter(p => 
    p.mobile?.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.tid?.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.ticketID?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#06080a] flex items-center justify-center p-8 selection:bg-yellow-500/30 font-sans">
        <div className="w-full max-w-2xl relative">
          <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-64 h-64 bg-yellow-500/10 blur-[100px] animate-pulse"></div>
          <Card variant="glass" className="!p-16 md:!p-32 border-white/[0.05] rounded-[4rem] md:rounded-[6rem] text-center shadow-5xl bg-[#0d0f13]/90 backdrop-blur-5xl">
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1.2 }}
              className="flex flex-col items-center gap-6 mb-16"
            >
              <img src="/assets/logo.png" className="w-24 h-24 md:w-32 md:h-32 object-contain filter drop-shadow-[0_0_20px_rgba(234,179,8,0.4)]" alt="Admin" />
            </motion.div>
            <h2 className="text-5xl md:text-7xl font-black text-white uppercase italic tracking-tighter mb-8">
              COMMAND <span className="text-yellow-500">CORE</span>
            </h2>
            <form onSubmit={handleLogin} className="space-y-12">
              <input 
                type="password" 
                placeholder="SYSTEM_SEC_KEY" 
                className="w-full bg-black/60 border border-white/5 rounded-[3rem] px-12 py-10 text-white text-center focus:border-yellow-500/40 outline-none transition-all font-mono tracking-[1.5em] text-[13px]"
                value={passInput}
                onChange={(e) => setPassInput(e.target.value)}
              />
              <button type="submit" className="w-full py-10 bg-white text-black font-black uppercase text-[12px] tracking-[0.6em] rounded-[3rem] hover:bg-yellow-500 transition-all italic shadow-4xl">
                Establish Uplink
              </button>
            </form>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#060709] text-white pt-12 pb-60 px-6 md:px-20 selection:bg-yellow-500/30 font-sans overflow-x-hidden">
      
      {/* 🧭 NAVIGATION */}
      <nav className="fixed top-0 left-0 w-full h-32 px-6 md:px-12 flex justify-between items-center z-[200] bg-[#060709]/80 backdrop-blur-3xl border-b border-white/[0.03]">
        <div className="flex items-center gap-4 cursor-pointer group" onClick={() => navigate('/')}>
          <img src="/assets/logo.png" alt="Noor-E-Zar" className="h-12 w-12 object-contain transition-transform group-hover:scale-110" />
          <div className="flex flex-col">
            <span className="text-white font-black tracking-[0.2em] uppercase italic text-lg leading-none">NOOR-E-ZAR</span>
            <span className="text-yellow-500/50 text-[7px] font-black uppercase tracking-[0.4em] mt-1">Admin Command</span>
          </div>
        </div>
        
        <button onClick={handleLogout} className="px-8 py-3 bg-red-500/10 border border-red-500/20 text-red-500 text-[9px] font-black uppercase tracking-[0.3em] rounded-full italic hover:bg-red-500 hover:text-black transition-all">
          Terminate Session
        </button>
      </nav>

      <div className="fixed inset-0 pointer-events-none opacity-[0.04] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] z-50"></div>

      <div className="max-w-[1900px] mx-auto mt-40 space-y-16 relative z-10">
        <div className="flex flex-col xl:flex-row gap-16 justify-between items-start xl:items-end mb-16">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-6 px-8 py-4 rounded-full border border-green-500/20 bg-green-500/5 text-green-500 text-[11px] font-black uppercase tracking-[0.7em] italic">
              <span className="w-3 h-3 bg-green-500 rounded-full animate-ping"></span> 
              System Ledger Active
            </div>
            <h2 className="text-7xl md:text-[10rem] font-black uppercase italic tracking-tighter leading-[0.8]">
              SYSTEM <span className="text-transparent stroke-text italic">CORE</span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-8 w-full xl:w-auto">
             <button onClick={runLuckyDraw} disabled={drawLoading} className="flex-1 xl:flex-none px-16 py-10 bg-yellow-500 text-black rounded-[3rem] text-[12px] font-black uppercase tracking-[0.2em] hover:bg-white transition-all italic shadow-5xl">
               {drawLoading ? 'EXECUTING ALGORITHM...' : '🚀 Initialize Draw'}
             </button>
             <button onClick={exportToExcel} className="px-16 py-10 bg-white/[0.03] border border-white/10 rounded-[3rem] text-[12px] font-black uppercase tracking-[0.2em] italic hover:bg-white/10 transition-all">
               Export Snapshot
             </button>
          </div>
        </div>

        {/* 📊 Intelligence Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div className="bg-[#0a0c10]/80 backdrop-blur-5xl border border-white/[0.05] p-12 rounded-[4rem]">
            <p className="text-[12px] font-black text-zinc-700 uppercase tracking-[0.4em] mb-6 italic">Total Nodes</p>
            <h3 className="text-8xl font-black italic tracking-tighter leading-none">{payments.length}</h3>
          </div>

          <div className="bg-[#0a0c10]/80 backdrop-blur-5xl border border-white/[0.05] p-12 rounded-[4rem]">
            <p className="text-[12px] font-black text-zinc-700 uppercase tracking-[0.4em] mb-6 italic">Verified Volume</p>
            <h3 className="text-8xl font-black italic tracking-tighter leading-none text-green-500">
              {payments.filter(p => p.status === 'verified').length}
            </h3>
          </div>

          <div className="flex items-center">
              <input 
                type="text" 
                placeholder="PROBE LEDGER DATA..."
                className="w-full bg-[#0a0c10]/60 border border-white/[0.05] rounded-[5rem] px-12 py-10 text-[18px] font-black text-white focus:border-yellow-500/30 outline-none transition-all placeholder:text-zinc-900 tracking-[0.2em] font-mono italic"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
          </div>
        </div>

        {/* 🏔️ Ledger Table */}
        <Card variant="glass" className="!p-0 border-white/[0.05] rounded-[4rem] overflow-hidden shadow-6xl bg-[#0a0c10]/90 backdrop-blur-5xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[1400px]">
              <thead>
                <tr className="bg-white/[0.02] border-b border-white/[0.04]">
                  {["Node Identity", "Ticket Asset", "Uplink TID", "Protocol Status", "Admin Override"].map((h, i) => (
                    <th key={i} className="px-20 py-16 text-[12px] font-black text-zinc-600 uppercase tracking-[0.6em] italic">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.02]">
                <AnimatePresence mode='popLayout'>
                  {filteredPayments.map((p) => (
                    <motion.tr 
                      layout
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0, x: -20 }}
                      key={p.id} 
                      className="hover:bg-yellow-500/[0.02] transition-colors group"
                    >
                      <td className="px-20 py-16">
                          <p className="text-3xl font-black tracking-tighter text-white/90 italic">+{p.mobile}</p>
                      </td>
                      <td className="px-20 py-16 text-yellow-500/90 font-mono text-2xl font-black tracking-[0.3em] italic">#{p.ticketID}</td>
                      <td className="px-20 py-16 text-zinc-700 font-mono text-[11px] uppercase group-hover:text-zinc-400 tracking-widest">{p.tid}</td>
                      <td className="px-20 py-16">
                        <button 
                          onClick={() => toggleVerification(p.id, p.status)}
                          className={`text-[10px] font-black uppercase px-10 py-4 rounded-3xl border transition-all italic tracking-widest ${p.status === 'verified' ? 'bg-green-500/10 text-green-500 border-green-500/20' : 'bg-blue-500/5 text-blue-500/40 border-blue-500/10 animate-pulse'}`}
                        >
                          {p.status}
                        </button>
                      </td>
                      <td className="px-20 py-16">
                        <button onClick={() => handleDelete(p.id)} className="text-red-950 hover:text-red-500 text-[11px] font-black uppercase tracking-[0.4em] transition-all italic underline underline-offset-[16px]">
                          Purge Record
                        </button>
                      </td>
                    </motion.tr>
                  ))}
                </AnimatePresence>
              </tbody>
            </table>
          </div>
        </Card>
      </div>

      <style>{`
        .stroke-text {
          -webkit-text-stroke: 5px rgba(255,255,255,0.08);
          color: transparent;
        }
        @media (max-width: 768px) {
          .stroke-text { -webkit-text-stroke: 1.5px rgba(255,255,255,0.08); }
        }
      `}</style>
    </div>
  );
};

export default Admin;