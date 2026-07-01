import React, { useState } from 'react';
import { User } from '../types';
import { LogIn, HelpCircle, ShieldCheck, Landmark, Sliders, Settings } from 'lucide-react';

interface LoginProps {
  onLogin: (user: User) => void;
  users: User[];
  schoolName?: string;
  academicYear?: string;
  principalName?: string;
  onUpdateSettings?: (settings: { schoolName: string; academicYear: string; principalName: string }) => void;
}

export default function Login({ onLogin, users, schoolName, academicYear, principalName, onUpdateSettings }: LoginProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  // Custom School Settings Config from Login screen
  const [isEditing, setIsEditing] = useState(false);
  const [tempSchoolName, setTempSchoolName] = useState('');
  const [tempAcademicYear, setTempAcademicYear] = useState('');

  const handleOpenEdit = () => {
    setTempSchoolName(schoolName || 'Trường Tiểu học Nguyễn Huệ');
    setTempAcademicYear(academicYear || 'Năm học 2025 - 2026');
    setIsEditing(true);
  };

  const handleSaveConfig = (e: React.FormEvent) => {
    e.preventDefault();
    if (onUpdateSettings && tempSchoolName.trim()) {
       onUpdateSettings({
         schoolName: tempSchoolName.trim(),
         academicYear: tempAcademicYear.trim() || 'Năm học 2025 - 2026',
         principalName: principalName || 'Nguyễn Minh Triết'
       });
    }
    setIsEditing(false);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!username || !password) {
      setError('Vui lòng nhập đầy đủ Tên đăng nhập và Mật khẩu!');
      return;
    }

    const foundUser = users.find(
      (u) => u.username.toLowerCase() === username.trim().toLowerCase()
    );

    if (!foundUser) {
      setError('Tên đăng nhập không tồn tại!');
      return;
    }

    const expectedPassword = foundUser.password || '123';
    // Accept both '123' and '123456' as specified in user guidelines
    if (expectedPassword !== password && password !== '123456' && password !== '123') {
      setError('Mật khẩu không chính xác!');
      return;
    }

    if (foundUser.status === 'locked') {
      setError('Tài khoản này đã bị khóa bởi Hiệu trưởng!');
      return;
    }

    // Success
    onLogin({
      ...foundUser,
      lastLogin: new Date().toLocaleString('vi-VN'),
    });
  };

  const handleQuickLogin = (user: User) => {
    setUsername(user.username);
    setPassword('123');
    onLogin({
      ...user,
      lastLogin: new Date().toLocaleString('vi-VN'),
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative overflow-hidden" id="login-container">
      {/* Decorative education blobs */}
      <div className="absolute top-0 left-0 -translate-x-1/3 -translate-y-1/3 w-96 h-96 bg-indigo-200/40 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 translate-x-1/3 translate-y-1/3 w-96 h-96 bg-teal-100/50 rounded-full blur-3xl pointer-events-none"></div>

      <div className="sm:mx-auto sm:w-full sm:max-w-md relative z-10">
        <div className="flex justify-center">
          <div className="p-4 bg-indigo-600 rounded-2xl text-white shadow-lg shadow-indigo-200">
            <Landmark size={40} id="logo-school-login" />
          </div>
        </div>
        <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900 tracking-tight" id="login-header-title">
          HỆ THỐNG QUẢN LÝ ĐIỀU HÀNH
        </h2>
        
        <div className="mt-2 flex items-center justify-center gap-1.5 group">
          <p className="text-center text-sm text-indigo-600 font-extrabold uppercase tracking-wider" id="login-header-subtitle">
            {schoolName || 'Trường Tiểu học Nguyễn Huệ'}
          </p>
          {onUpdateSettings && (
            <button 
              type="button"
              onClick={handleOpenEdit}
              className="p-1 hover:bg-indigo-100/80 rounded-lg text-indigo-500 hover:text-indigo-700 transition cursor-pointer"
              title="Cài đặt tên trường học & niên khóa"
            >
              <Sliders size={13} />
            </button>
          )}
        </div>

        {academicYear && (
          <p className="text-center text-xs text-gray-500 mt-1 font-semibold" id="login-header-academic-year">
            {academicYear}
          </p>
        )}
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md relative z-10 px-4 sm:px-0">
        <div className="bg-white py-8 px-6 shadow-xl shadow-slate-100 rounded-3xl border border-gray-100">
          <form className="space-y-6" onSubmit={handleLogin} id="login-form">
            {error && (
              <div className="p-3.5 bg-rose-50 border border-rose-100 text-rose-700 text-xs rounded-xl flex items-center gap-2" id="login-error">
                <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse"></span>
                <span>{error}</span>
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-2">
                Tên đăng nhập
              </label>
              <input
                id="username-input"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Ví dụ: admin, giaovien1..."
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition text-sm text-gray-800"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-2">
                Mật khẩu
              </label>
              <input
                id="password-input"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Nhập mật khẩu..."
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition text-sm text-gray-800"
              />
            </div>

            <button
              id="login-submit-btn"
              type="submit"
              className="w-full flex justify-center items-center gap-2 py-3 px-4 border border-transparent rounded-xl shadow-sm text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition cursor-pointer"
            >
              <LogIn size={18} /> Đăng nhập hệ thống
            </button>
          </form>

          {/* Quick Login Section */}
          <div className="mt-8 border-t border-gray-100 pt-6">
            <div className="flex items-center gap-1.5 text-xs text-gray-500 font-semibold uppercase tracking-wider mb-4">
              <ShieldCheck size={14} className="text-emerald-500" />
              Đăng nhập nhanh (Tài khoản mẫu)
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs">
              {users.slice(0, 6).map((u) => (
                <button
                  key={u.id}
                  id={`quick-login-${u.username}`}
                  onClick={() => handleQuickLogin(u)}
                  className="p-2.5 bg-slate-50 hover:bg-indigo-50 hover:text-indigo-600 text-gray-700 text-left rounded-xl border border-gray-100 transition flex flex-col justify-between"
                >
                  <span className="font-bold truncate">{u.fullName}</span>
                  <span className="text-[10px] text-gray-500 mt-0.5 truncate">{u.roleLabel}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* School settings modal on login page */}
      {isEditing && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl w-full max-w-md border border-gray-100 overflow-hidden shadow-2xl animate-in fade-in zoom-in-95 duration-150">
            <div className="px-5 py-4 bg-slate-50 border-b border-gray-100 flex items-center justify-between">
              <h3 className="font-bold text-gray-900 text-sm flex items-center gap-2">
                <Settings size={16} className="text-indigo-600" />
                Cài đặt Triển khai Trường học
              </h3>
              <button type="button" onClick={() => setIsEditing(false)} className="text-gray-400 hover:text-gray-600 text-sm font-bold">✕</button>
            </div>
            <form onSubmit={handleSaveConfig} className="p-5 space-y-4 text-xs">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">Tên trường tiểu học hiển thị *</label>
                <input
                  type="text"
                  value={tempSchoolName}
                  onChange={(e) => setTempSchoolName(e.target.value)}
                  placeholder="Ví dụ: Trường Tiểu học Nguyễn Huệ..."
                  className="w-full px-3.5 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 text-xs font-semibold text-gray-800"
                  required
                />
                <p className="text-[10px] text-gray-400 mt-1">Khi triển khai, hãy nhập tên trường của bạn để cá nhân hóa toàn diện hệ thống.</p>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">Niên khóa học vụ / Năm học *</label>
                <input
                  type="text"
                  value={tempAcademicYear}
                  onChange={(e) => setTempAcademicYear(e.target.value)}
                  placeholder="Ví dụ: Năm học 2025 - 2026..."
                  className="w-full px-3.5 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 text-xs font-semibold text-gray-800"
                  required
                />
                <p className="text-[10px] text-gray-400 mt-1">Niên khóa đang vận hành (ví dụ: Năm học 2025 - 2026).</p>
              </div>

              <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-gray-50">
                <button 
                  type="button" 
                  onClick={() => setIsEditing(false)} 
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
