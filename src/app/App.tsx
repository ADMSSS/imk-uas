import React, { useState, useEffect } from 'react';
import { 
  Home, 
  FileText, 
  User, 
  Plus, 
  MapPin, 
  Camera, 
  ChevronRight, 
  AlertCircle, 
  CheckCircle2, 
  ShieldCheck, 
  Bell,
  Menu,
  Phone,
  HelpCircle,
  Settings,
  Globe,
  Info
} from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [reportStep, setReportStep] = useState(0); // 0: Idle, 1: Category, 2: Form, 3: Success
  const [isLoading, setIsLoading] = useState(true);

  // Simulate Splash Screen
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  // --- COMPONENTS ---

  const SplashScreen = () => (
    <div className="flex flex-col items-center justify-center h-screen bg-red-700 text-white animate-fade-in">
      <div className="w-20 h-20 bg-white rounded-2xl flex items-center justify-center mb-4 shadow-lg">
        <span className="text-4xl">🏛️</span>
      </div>
      <h1 className="text-2xl font-bold tracking-wider">HALO MASBUP</h1>
      <p className="text-sm opacity-80 mt-2">Aspirasi Warga Kediri</p>
      <div className="mt-8 w-8 h-8 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
    </div>
  );

  const Header = ({ title, showNotif = true }) => (
    <div className="bg-red-700 text-white p-6 pt-12 rounded-b-3xl shadow-md sticky top-0 z-10">
      <div className="flex justify-between items-center">
        <div>
          <p className="text-xs opacity-80 mb-1">Selamat Datang,</p>
          <h1 className="text-xl font-bold">{title}</h1>
        </div>
        {showNotif && (
          <button className="p-2 bg-red-800 rounded-full hover:bg-red-900 transition relative">
            <Bell size={20} />
            <span className="absolute top-2 right-2 w-2 h-2 bg-yellow-400 rounded-full border border-red-800"></span>
          </button>
        )}
      </div>
    </div>
  );

  // --- HOME PAGE ---
  const HomeView = () => (
    <div className="pb-24 animate-in slide-in-from-bottom-4 duration-500">
      <Header title="Adam Rizky Febrian" />
      
      <div className="px-5 -mt-6">
        {/* Stats Card */}
        <div className="bg-white p-4 rounded-xl shadow-lg border border-gray-100 flex justify-between items-center">
          <div className="text-center w-1/3 border-r border-gray-100">
            <p className="text-2xl font-bold text-red-600">12</p>
            <p className="text-xs text-gray-500">Laporan</p>
          </div>
          <div className="text-center w-1/3 border-r border-gray-100">
            <p className="text-2xl font-bold text-yellow-500">2</p>
            <p className="text-xs text-gray-500">Proses</p>
          </div>
          <div className="text-center w-1/3">
            <p className="text-2xl font-bold text-green-600">10</p>
            <p className="text-xs text-gray-500">Selesai</p>
          </div>
        </div>

        {/* Call to Action - PROBLEM SOLVED: Navigasi Laporan lebih jelas */}
        <div className="mt-6">
          <h2 className="font-bold text-gray-800 mb-3 text-lg">Layanan Utama</h2>
          <div className="grid grid-cols-2 gap-4">
            <button 
              onClick={() => { setActiveTab('lapor'); setReportStep(1); }}
              className="bg-red-50 p-4 rounded-xl border border-red-100 flex flex-col items-center justify-center gap-2 hover:bg-red-100 transition shadow-sm active:scale-95"
            >
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center text-red-600">
                <FileText size={24} />
              </div>
              <span className="font-semibold text-red-900">Buat Laporan</span>
            </button>

            <button className="bg-blue-50 p-4 rounded-xl border border-blue-100 flex flex-col items-center justify-center gap-2 hover:bg-blue-100 transition shadow-sm active:scale-95">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
                <MapPin size={24} />
              </div>
              <span className="font-semibold text-blue-900">Pantau Lokasi</span>
            </button>
          </div>
        </div>

        {/* Recent News - PROBLEM SOLVED: Mengisi whitespace */}
        <div className="mt-8">
          <div className="flex justify-between items-center mb-3">
            <h2 className="font-bold text-gray-800 text-lg">Info Terkini</h2>
            <button className="text-xs text-red-600 font-semibold">Lihat Semua</button>
          </div>
          <div className="space-y-3">
            {[1, 2].map((i) => (
              <div key={i} className="flex gap-3 bg-white p-3 rounded-xl shadow-sm border border-gray-100">
                <div className="w-20 h-20 bg-gray-200 rounded-lg flex-shrink-0"></div>
                <div>
                  <h3 className="font-semibold text-sm line-clamp-2">Perbaikan Jalan di Kecamatan Mojoroto Segera Dilaksanakan</h3>
                  <p className="text-xs text-gray-400 mt-1">2 Jam yang lalu</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  // --- REPORT FLOW (The Redesign Task) ---
  const ReportFlow = () => {
    const categories = [
      { id: 1, name: 'Infrastruktur', icon: '🏗️', desc: 'Jalan rusak, jembatan, gedung' },
      { id: 2, name: 'Kebersihan', icon: '🧹', desc: 'Sampah menumpuk, selokan' },
      { id: 3, name: 'Sosial', icon: '🤝', desc: 'Bantuan sosial, ketertiban' },
      { id: 4, name: 'Lainnya', icon: '📝', desc: 'Administrasi, layanan publik' },
    ];

    if (reportStep === 1) {
      return (
        <div className="pb-24 animate-in slide-in-from-right duration-300">
          <div className="bg-white p-4 sticky top-0 border-b z-10 flex items-center gap-3">
            <button onClick={() => { setReportStep(0); setActiveTab('home'); }} className="p-2 hover:bg-gray-100 rounded-full">
              <ChevronRight className="rotate-180" size={24} />
            </button>
            <h1 className="font-bold text-lg">Pilih Kategori</h1>
            <div className="ml-auto text-sm font-semibold text-red-600">1/3</div>
          </div>
          
          <div className="p-5 grid gap-4">
            {categories.map((cat) => (
              <button 
                key={cat.id}
                onClick={() => setReportStep(2)}
                className="flex items-center gap-4 p-4 bg-white border border-gray-200 rounded-xl shadow-sm hover:border-red-500 hover:shadow-md transition text-left group"
              >
                <div className="text-3xl group-hover:scale-110 transition">{cat.icon}</div>
                <div>
                  <h3 className="font-bold text-gray-800">{cat.name}</h3>
                  <p className="text-xs text-gray-500">{cat.desc}</p>
                </div>
                <ChevronRight className="ml-auto text-gray-300 group-hover:text-red-500" size={20} />
              </button>
            ))}
          </div>
        </div>
      );
    }

    if (reportStep === 2) {
      return (
        <div className="pb-24 animate-in slide-in-from-right duration-300">
           <div className="bg-white p-4 sticky top-0 border-b z-10 flex items-center gap-3">
            <button onClick={() => setReportStep(1)} className="p-2 hover:bg-gray-100 rounded-full">
              <ChevronRight className="rotate-180" size={24} />
            </button>
            <h1 className="font-bold text-lg">Detail Laporan</h1>
            <div className="ml-auto text-sm font-semibold text-red-600">2/3</div>
          </div>

          <div className="p-5 space-y-6">
            {/* Location */}
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Lokasi Kejadian</label>
              <div className="flex gap-2">
                <input type="text" placeholder="Jl. Veteran No. 12..." className="w-full p-3 bg-gray-50 rounded-lg border border-gray-200 focus:outline-none focus:border-red-500 text-sm" />
                <button className="bg-blue-100 text-blue-600 p-3 rounded-lg hover:bg-blue-200">
                  <MapPin size={20} />
                </button>
              </div>
            </div>

            {/* Photo Upload */}
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Foto Bukti</label>
              <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 flex flex-col items-center justify-center text-gray-400 bg-gray-50 hover:bg-gray-100 cursor-pointer transition">
                <Camera size={32} className="mb-2" />
                <span className="text-xs">Ketuk untuk ambil foto</span>
              </div>
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Deskripsi Laporan</label>
              <textarea rows={4} className="w-full p-3 bg-gray-50 rounded-lg border border-gray-200 focus:outline-none focus:border-red-500 text-sm" placeholder="Jelaskan detail permasalahan..."></textarea>
            </div>

            {/* Privacy Notice - PROBLEM SOLVED: Bahasa yang lebih humanis */}
            <div className="bg-green-50 p-3 rounded-lg flex gap-3 items-start">
              <ShieldCheck className="text-green-600 flex-shrink-0" size={20} />
              <p className="text-xs text-green-800 leading-relaxed">
                <span className="font-bold">Privasi Dijamin.</span> Identitas Anda akan dirahasiakan dan hanya digunakan untuk verifikasi petugas.
              </p>
            </div>

            <button 
              onClick={() => setReportStep(3)}
              className="w-full bg-red-600 text-white py-4 rounded-xl font-bold text-lg shadow-lg hover:bg-red-700 active:scale-95 transition"
            >
              Kirim Laporan
            </button>
          </div>
        </div>
      );
    }

    if (reportStep === 3) {
      return (
        <div className="flex flex-col items-center justify-center h-[80vh] px-8 text-center animate-in zoom-in duration-300">
          <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center text-green-600 mb-6 animate-bounce">
            <CheckCircle2 size={48} />
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Laporan Terkirim!</h2>
          <p className="text-gray-500 mb-8 leading-relaxed">Terima kasih atas kontribusi Anda. Laporan akan diverifikasi maksimal 1x24 jam.</p>
          
          <div className="w-full space-y-3">
             <button 
              onClick={() => { setReportStep(0); setActiveTab('riwayat'); }}
              className="w-full bg-gray-900 text-white py-3 rounded-xl font-semibold shadow-md hover:bg-gray-800"
            >
              Pantau Status
            </button>
            <button 
              onClick={() => { setReportStep(0); setActiveTab('home'); }}
              className="w-full py-3 text-gray-500 font-semibold hover:text-gray-900"
            >
              Kembali ke Beranda
            </button>
          </div>
        </div>
      );
    }
    return null;
  };

  // --- OTHERS / LAINNYA PAGE (NEW) ---
  const MoreView = () => (
    <div className="pb-24 animate-in slide-in-from-bottom-4 duration-500">
      <div className="bg-red-700 text-white p-6 pt-12 pb-8 rounded-b-3xl shadow-md">
        <h1 className="text-xl font-bold">Menu Lainnya</h1>
        <p className="text-xs opacity-80 mt-1">Layanan Tambahan & Informasi</p>
      </div>

      <div className="px-5 -mt-4 space-y-4">
        {/* Emergency Section */}
        <div className="bg-white p-4 rounded-xl shadow-lg border border-gray-100">
           <h3 className="font-bold text-gray-800 mb-3 text-sm flex items-center gap-2">
             <div className="w-2 h-4 bg-red-600 rounded-full"></div>
             Nomor Darurat
           </h3>
           <div className="grid grid-cols-3 gap-3">
             <button className="flex flex-col items-center justify-center p-3 bg-red-50 rounded-lg hover:bg-red-100 transition border border-red-100">
               <div className="p-2 bg-red-200 rounded-full text-red-700 mb-2"><Phone size={20} /></div>
               <span className="text-xs font-bold text-gray-700">Polisi</span>
               <span className="text-[10px] text-red-600 font-mono">110</span>
             </button>
             <button className="flex flex-col items-center justify-center p-3 bg-red-50 rounded-lg hover:bg-red-100 transition border border-red-100">
               <div className="p-2 bg-red-200 rounded-full text-red-700 mb-2"><Phone size={20} /></div>
               <span className="text-xs font-bold text-gray-700">Ambulans</span>
               <span className="text-[10px] text-red-600 font-mono">119</span>
             </button>
             <button className="flex flex-col items-center justify-center p-3 bg-red-50 rounded-lg hover:bg-red-100 transition border border-red-100">
               <div className="p-2 bg-red-200 rounded-full text-red-700 mb-2"><Phone size={20} /></div>
               <span className="text-xs font-bold text-gray-700">Damkar</span>
               <span className="text-[10px] text-red-600 font-mono">113</span>
             </button>
           </div>
        </div>

        {/* General Menu */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <button className="w-full flex items-center gap-4 p-4 hover:bg-gray-50 transition border-b border-gray-100 text-left">
             <div className="text-blue-600 bg-blue-50 p-2 rounded-lg"><HelpCircle size={20} /></div>
             <div>
               <h4 className="font-semibold text-gray-800 text-sm">Panduan Aplikasi</h4>
               <p className="text-xs text-gray-400">Cara membuat laporan yang baik</p>
             </div>
             <ChevronRight className="ml-auto text-gray-300" size={16} />
          </button>
          
          <button className="w-full flex items-center gap-4 p-4 hover:bg-gray-50 transition border-b border-gray-100 text-left">
             <div className="text-purple-600 bg-purple-50 p-2 rounded-lg"><Info size={20} /></div>
             <div>
               <h4 className="font-semibold text-gray-800 text-sm">Tentang Kediri</h4>
               <p className="text-xs text-gray-400">Visi Misi & Program Pemerintah</p>
             </div>
             <ChevronRight className="ml-auto text-gray-300" size={16} />
          </button>

          <button className="w-full flex items-center gap-4 p-4 hover:bg-gray-50 transition border-b border-gray-100 text-left">
             <div className="text-orange-600 bg-orange-50 p-2 rounded-lg"><Globe size={20} /></div>
             <div>
               <h4 className="font-semibold text-gray-800 text-sm">Website Resmi</h4>
               <p className="text-xs text-gray-400">kedirikab.go.id</p>
             </div>
             <ChevronRight className="ml-auto text-gray-300" size={16} />
          </button>

          <button className="w-full flex items-center gap-4 p-4 hover:bg-gray-50 transition text-left">
             <div className="text-gray-600 bg-gray-100 p-2 rounded-lg"><Settings size={20} /></div>
             <div>
               <h4 className="font-semibold text-gray-800 text-sm">Pengaturan</h4>
               <p className="text-xs text-gray-400">Notifikasi & Bahasa</p>
             </div>
             <ChevronRight className="ml-auto text-gray-300" size={16} />
          </button>
        </div>
      </div>
    </div>
  );

  // --- PROFILE / ABOUT PAGE (Fixing the Red Text) ---
  const ProfileView = () => (
    <div className="pb-24 animate-in slide-in-from-bottom-4 duration-500">
      <div className="bg-red-700 text-white p-6 pt-12 pb-16 rounded-b-[3rem] shadow-md text-center">
         <div className="w-24 h-24 bg-white rounded-full mx-auto mb-3 border-4 border-red-800 overflow-hidden flex items-center justify-center">
            <User size={40} className="text-gray-300" />
         </div>
         <h2 className="text-xl font-bold">Adam Rizky Febrian</h2>
         <p className="opacity-80 text-sm">Masyarakat Umum</p>
      </div>

      <div className="px-5 -mt-8 space-y-4">
        <div className="bg-white p-5 rounded-xl shadow-lg border border-gray-100">
          <h3 className="font-bold text-gray-800 mb-4 border-b pb-2">Tentang Aplikasi</h3>
          
          <div className="space-y-4">
            <div className="flex gap-4 items-start">
               <div className="p-2 bg-blue-50 rounded-lg text-blue-600"><ShieldCheck size={20} /></div>
               <div>
                 <h4 className="font-semibold text-gray-800 text-sm">Keamanan Data</h4>
                 {/* PROBLEM SOLVED: Mengganti teks merah seram menjadi teks informatif */}
                 <p className="text-xs text-gray-500 leading-relaxed mt-1">
                   Kami menggunakan enkripsi standar pemerintah untuk melindungi NIK dan data pribadi Anda. Data tidak akan disebar ke pihak ketiga.
                 </p>
               </div>
            </div>

            <div className="flex gap-4 items-start">
               <div className="p-2 bg-yellow-50 rounded-lg text-yellow-600"><AlertCircle size={20} /></div>
               <div>
                 <h4 className="font-semibold text-gray-800 text-sm">Penyalahgunaan</h4>
                 <p className="text-xs text-gray-500 leading-relaxed mt-1">
                   Laporan palsu dapat dikenakan sanksi sesuai UU ITE yang berlaku. Bijaklah dalam melapor.
                 </p>
               </div>
            </div>
          </div>
        </div>

        <button className="w-full p-4 bg-white border border-gray-200 text-red-600 font-semibold rounded-xl shadow-sm hover:bg-red-50">
          Keluar Aplikasi
        </button>
      </div>
    </div>
  );

  if (isLoading) return <SplashScreen />;

  return (
    <div className="bg-gray-50 min-h-screen font-sans text-gray-800 max-w-md mx-auto relative shadow-2xl overflow-hidden border-x border-gray-200">
      
      {/* Dynamic Content */}
      <main className="min-h-screen">
        {activeTab === 'home' && <HomeView />}
        {activeTab === 'lapor' && <ReportFlow />}
        {activeTab === 'riwayat' && (
           <div className="pt-12 px-5 pb-24 text-center">
             <div className="mt-20 opacity-50">
               <FileText size={48} className="mx-auto mb-2" />
               <p>Belum ada riwayat laporan</p>
             </div>
           </div>
        )}
        {activeTab === 'lainnya' && <MoreView />}
        {activeTab === 'profil' && <ProfileView />}
      </main>

      {/* Bottom Navigation */}
      {/* PROBLEM SOLVED: Navigasi ergonomis di bawah */}
      <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white border-t border-gray-200 px-6 py-3 flex justify-between items-center z-50 rounded-t-2xl shadow-[0_-5px_10px_rgba(0,0,0,0.05)]">
        <button 
          onClick={() => { setActiveTab('home'); setReportStep(0); }}
          className={`flex flex-col items-center gap-1 ${activeTab === 'home' ? 'text-red-600' : 'text-gray-400 hover:text-gray-600'}`}
        >
          <Home size={24} strokeWidth={activeTab === 'home' ? 2.5 : 2} />
          <span className="text-[10px] font-medium">Beranda</span>
        </button>

        <button 
          onClick={() => { setActiveTab('riwayat'); setReportStep(0); }}
          className={`flex flex-col items-center gap-1 ${activeTab === 'riwayat' ? 'text-red-600' : 'text-gray-400 hover:text-gray-600'}`}
        >
          <FileText size={24} strokeWidth={activeTab === 'riwayat' ? 2.5 : 2} />
          <span className="text-[10px] font-medium">Riwayat</span>
        </button>

        {/* Floating Action Button Effect */}
        <div className="-mt-8">
          <button 
            onClick={() => { setActiveTab('lapor'); setReportStep(1); }}
            className="bg-red-600 text-white w-14 h-14 rounded-full shadow-lg shadow-red-600/30 flex items-center justify-center transform transition hover:scale-105 active:scale-95"
          >
            <Plus size={28} />
          </button>
        </div>

        <button 
          onClick={() => { setActiveTab('lainnya'); setReportStep(0); }}
          className={`flex flex-col items-center gap-1 ${activeTab === 'lainnya' ? 'text-red-600' : 'text-gray-400 hover:text-gray-600'}`}
        >
          <Menu size={24} strokeWidth={activeTab === 'lainnya' ? 2.5 : 2} />
          <span className="text-[10px] font-medium">Lainnya</span>
        </button>

        <button 
          onClick={() => { setActiveTab('profil'); setReportStep(0); }}
          className={`flex flex-col items-center gap-1 ${activeTab === 'profil' ? 'text-red-600' : 'text-gray-400 hover:text-gray-600'}`}
        >
          <User size={24} strokeWidth={activeTab === 'profil' ? 2.5 : 2} />
          <span className="text-[10px] font-medium">Profil</span>
        </button>
      </div>
    </div>
  );
}