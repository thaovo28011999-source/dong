import React, { useState, useEffect } from 'react';
import { User, SchoolSettings, Notification } from '../types';
import { 
  Menu, 
  X, 
  LayoutDashboard, 
  Users, 
  GraduationCap, 
  CalendarRange, 
  BookMarked, 
  ClipboardCheck, 
  HardDrive, 
  Sparkles, 
  CloudLightning, 
  Bell, 
  LogOut,
  ChevronRight,
  ShieldAlert,
  Sliders,
  BarChart3
} from 'lucide-react';

interface AppLayoutProps {
  currentUser: User;
  settings: SchoolSettings;
  notifications: Notification[];
  activeModule: string;
  setActiveModule: (module: string) => void;
  onLogout: () => void;
  onUpdateSettings?: (settings: SchoolSettings) => void;
  children: React.ReactNode;
}

export default function AppLayout({
  currentUser,
  settings,
  notifications,
  activeModule,
  setActiveModule,
  onLogout,
  onUpdateSettings,
  children
}: AppLayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currentDateTime, setCurrentDateTime] = useState<string>('');

  const [isEditOpen, setIsEditOpen] = useState(false);
  const [schoolNameVal, setSchoolNameVal] = useState(settings.schoolName);
  const [academicYearVal, setAcademicYearVal] = useState(settings.academicYear);

  useEffect(() => {
    setSchoolNameVal(settings.schoolName);
    setAcademicYearVal(settings.academicYear);
  }, [settings]);

  const handleQuickSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    if (onUpdateSettings && schoolNameVal.trim()) {
      onUpdateSettings({
        schoolName: schoolNameVal.trim(),
        academicYear: academicYearVal.trim() || 'Năm học 2025 - 2026',
        principalName: settings.principalName || 'Hiệu trưởng'
      });
      setIsEditOpen(false);
    }
  };

  useEffect(() => {
    const updateDateTime = () => {
      const now = new Date();
      const days = ['Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];
      const dayName = days[now.getDay()];
      const dateStr = now.toLocaleDateString('vi-VN', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
      });
      const timeStr = now.toLocaleTimeString('vi-VN', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
      });
      setCurrentDateTime(`${dayName}, ${dateStr} | ${timeStr}`);
    };

    updateDateTime();
    const interval = setInterval(updateDateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Computed unread notifications
  const unreadCount = notifications.filter(n => 
    n.status === 'unread' && 
    (n.receiverId === currentUser.id || n.receiverRole === currentUser.role || n.receiverRole === 'all')
  ).length;

  const menuItems = [
    { id: 'dashboard', label: 'Bàn điều hành', icon: <LayoutDashboard size={16} />, roles: ['all'] },
    { id: 'accounts', label: 'Quản lý Tài khoản', icon: <Users size={16} />, roles: ['admin'] },
    { id: 'teachers', label: 'Cán bộ & Văn bằng', icon: <GraduationCap size={16} />, roles: ['all'] },
    { id: 'leave', label: 'Nghỉ phép & Dạy thay', icon: <CalendarRange size={16} />, roles: ['all'] },
    { id: 'academics', label: 'Chuyên môn & Thi đua', icon: <BookMarked size={16} />, roles: ['all'] },
    { id: 'reports', label: 'Thống kê & Báo cáo', icon: <BarChart3 size={16} />, roles: ['all'] },
    { id: 'adminwork', label: 'Hành chính & Giao việc', icon: <ClipboardCheck size={16} />, roles: ['all'] },
    { id: 'logistics', label: 'Hậu cần, Y tế & HS', icon: <HardDrive size={16} />, roles: ['all'] },
    { id: 'ai', label: 'Trợ lý AI Học Đường', icon: <Sparkles size={16} className="text-amber-500" />, roles: ['all'] },
    { id: 'notifs', label: 'Hộp thư chỉ đạo', icon: <Bell size={16} />, roles: ['all'], badge: unreadCount },
    { id: 'export', label: 'Mã nguồn Apps Script', icon: <CloudLightning size={16} />, roles: ['all'] },
  ];

  const filteredMenu = menuItems.filter(item => 
    item.roles.includes('all') || item.roles.includes(currentUser.role)
  );

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-gray-800" id="app-layout-root">
      
      {/* Top Header */}
      <header className="bg-slate-900 text-white h-16 shrink-0 flex items-center justify-between px-4 md:px-6 shadow-md z-40 relative">
        <div className="flex items-center gap-3">
          <button 
            id="mobile-menu-burger"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 -ml-2 text-gray-400 hover:text-white md:hidden cursor-pointer"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
          
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center font-black text-sm text-white shadow-md shadow-indigo-800/40">
              NH
            </div>
            <div>
              <span className="text-[9px] uppercase font-bold text-indigo-400 block tracking-wider leading-none">Hệ thống điều hành</span>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span className="text-xs md:text-sm font-extrabold text-white block tracking-tight" id="header-school-name">
                  {settings.schoolName}
                </span>
                {onUpdateSettings && (currentUser.role === 'admin' || currentUser.role === 'phoht') && (
                  <button 
                    onClick={() => setIsEditOpen(true)}
                    className="p-1 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-white transition cursor-pointer"
                    title="Cài đặt tên trường & năm học"
                  >
                    <Sliders size={12} />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Right tools */}
        <div className="flex items-center gap-3 md:gap-4">
          {/* Real-time Clock */}
          {currentDateTime && (
            <div className="hidden md:flex items-center gap-2 bg-slate-800/80 border border-slate-700/60 px-3 py-1.5 rounded-xl text-[11px] text-slate-200 font-bold tracking-tight">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse shrink-0"></span>
              <span>{currentDateTime}</span>
            </div>
          )}

          <div className="hidden lg:flex flex-col text-right">
            <span className="text-xs font-extrabold text-slate-100">{currentUser.fullName}</span>
            <span className="text-[10px] text-indigo-300 font-bold uppercase mt-0.5">{currentUser.roleLabel}</span>
          </div>

          <div className="w-px h-6 bg-slate-800 hidden lg:block"></div>

          {/* Quick notification bubble */}
          <button
            id="header-notification-bell"
            onClick={() => setActiveModule('notifs')}
            className="p-2 hover:bg-slate-800 text-gray-300 hover:text-white rounded-xl transition relative cursor-pointer"
          >
            <Bell size={18} />
            {unreadCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-indigo-500 text-white text-[9px] font-black rounded-full flex items-center justify-center animate-bounce">
                {unreadCount}
              </span>
            )}
          </button>

          {/* Logout button */}
          <button
            id="header-logout-btn"
            onClick={onLogout}
            className="flex items-center gap-1 px-3 py-1.5 bg-slate-800 hover:bg-rose-950 text-gray-300 hover:text-rose-200 rounded-xl transition text-xs font-semibold cursor-pointer border border-slate-700/60"
          >
            <LogOut size={14} /> <span className="hidden sm:inline">Đăng xuất</span>
          </button>
        </div>
      </header>

      {/* Main workspace (Sidebar + Container) */}
      <div className="flex-1 flex overflow-hidden relative">
        
        {/* Left Sidebar (Desktop) */}
        <aside className="w-64 bg-slate-900 border-r border-slate-800 shrink-0 hidden md:flex flex-col justify-between py-4 select-none">
          <div className="space-y-1.5 px-3">
            <span className="text-[10px] font-bold text-slate-500 uppercase px-3 block tracking-wider mb-2">Điều hành chính</span>
            {filteredMenu.map(item => (
              <button
                key={item.id}
                id={`sidebar-item-${item.id}`}
                onClick={() => setActiveModule(item.id)}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                  activeModule === item.id 
                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-950/40' 
                    : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  {item.icon}
                  <span>{item.label}</span>
                </div>
                {item.badge !== undefined && item.badge > 0 && (
                  <span className="bg-indigo-500 text-white text-[9px] px-1.5 py-0.5 rounded-full font-extrabold">{item.badge}</span>
                )}
                {activeModule === item.id && <ChevronRight size={12} className="text-white/60" />}
              </button>
            ))}
          </div>

          <div className="px-6 border-t border-slate-800 pt-4 text-center">
            <span className="text-[10px] text-slate-500 font-bold block">{settings.academicYear}</span>
            <span className="text-[9px] text-slate-600 font-bold block mt-0.5">Mã phiên bản: v2.4.0</span>
          </div>
        </aside>

        {/* Mobile slide-out drawer */}
        {mobileMenuOpen && (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 md:hidden" onClick={() => setMobileMenuOpen(false)}>
            <div className="w-64 h-full bg-slate-900 flex flex-col justify-between py-4" onClick={(e) => e.stopPropagation()}>
              <div className="space-y-1.5 px-3">
                <div className="flex items-center justify-between px-3 mb-4 border-b border-slate-800 pb-3">
                  <span className="text-xs font-black text-white uppercase">Danh mục nghiệp vụ</span>
                  <button onClick={() => setMobileMenuOpen(false)} className="text-gray-400 hover:text-white">✕</button>
                </div>
                {filteredMenu.map(item => (
                  <button
                    key={item.id}
                    onClick={() => { setActiveModule(item.id); setMobileMenuOpen(false); }}
                    className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-bold transition ${
                      activeModule === item.id 
                        ? 'bg-indigo-600 text-white' 
                        : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      {item.icon}
                      <span>{item.label}</span>
                    </div>
                    {item.badge !== undefined && item.badge > 0 && (
                      <span className="bg-indigo-500 text-white text-[9px] px-1.5 py-0.5 rounded-full font-bold">{item.badge}</span>
                    )}
                  </button>
                ))}
              </div>

              <div className="px-6 border-t border-slate-800 pt-4 text-center">
                <span className="text-[10px] text-slate-500 font-bold block">{settings.academicYear}</span>
                <span className="text-[9px] text-slate-600 font-bold block mt-0.5">Phát triển bởi BGH</span>
              </div>
            </div>
          </div>
        )}

        {/* Main Content scroll window */}
        <main className="flex-1 overflow-y-auto p-4 md:p-6">
          {children}
        </main>

      </div>

      {/* AppLayout Quick Settings Modal */}
      {isEditOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 text-gray-800">
          <div className="bg-white rounded-3xl w-full max-w-md border border-gray-100 overflow-hidden shadow-2xl animate-in fade-in zoom-in-95 duration-150">
            <div className="px-5 py-4 bg-slate-50 border-b border-gray-100 flex items-center justify-between">
              <h3 className="font-bold text-gray-900 text-sm flex items-center gap-2">
                <Sliders size={16} className="text-indigo-600" />
                Thay đổi Thông tin Trường học
              </h3>
              <button onClick={() => setIsEditOpen(false)} className="text-gray-400 hover:text-gray-600 font-bold text-sm">✕</button>
            </div>
            <form onSubmit={handleQuickSaveSettings} className="p-5 space-y-4 text-xs">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">Tên trường tiểu học hiển thị *</label>
                <input
                  type="text"
                  value={schoolNameVal}
                  onChange={(e) => setSchoolNameVal(e.target.value)}
                  placeholder="Ví dụ: Trường Tiểu học Nguyễn Huệ..."
                  className="w-full px-3.5 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 text-xs font-semibold text-gray-800"
                  required
                />
                <p className="text-[10px] text-gray-400 mt-1">Sử dụng tên trường của bạn để cá nhân hóa toàn bộ tiêu đề, bảng báo cáo và học vụ.</p>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">Niên khóa / Năm học vận hành *</label>
                <input
                  type="text"
                  value={academicYearVal}
                  onChange={(e) => setAcademicYearVal(e.target.value)}
                  placeholder="Ví dụ: Năm học 2025 - 2026..."
                  className="w-full px-3.5 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 text-xs font-semibold text-gray-800"
                  required
                />
                <p className="text-[10px] text-gray-400 mt-1">Niên khóa áp dụng hiện tại của trường (ví dụ: Năm học 2025 - 2026).</p>
              </div>

              <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-gray-50">
                <button 
                  type="button" 
                  onClick={() => setIsEditOpen(false)} 
                  className="px-4 py-2 border border-gray-200 hover:bg-gray-50 text-gray-600 rounded-xl font-bold"
                >
                  Hủy
                </button>
                <button 
                  type="submit" 
                  className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold transition shadow-md shadow-indigo-100"
                >
                  Lưu & Áp dụng
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
