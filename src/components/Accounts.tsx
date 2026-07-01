import React, { useState } from 'react';
import { User } from '../types';
import { Search, UserPlus, ShieldAlert, Key, Edit, Trash2, Check, Lock, Unlock, X } from 'lucide-react';

interface AccountsProps {
  users: User[];
  onAddUser: (user: User) => void;
  onUpdateUser: (id: string, updatedFields: Partial<User>) => void;
  onDeleteUser: (id: string) => void;
}

export default function Accounts({ users, onAddUser, onUpdateUser, onDeleteUser }: AccountsProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  
  // Form States
  const [formData, setFormData] = useState<Partial<User>>({
    username: '',
    fullName: '',
    role: 'giaovien',
    email: '',
    phone: '',
    department: 'Tổ chuyên môn 1-2-3',
    password: '123'
  });
  const [editingUserId, setEditingUserId] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState('');

  // Search & Filtered accounts
  const filteredUsers = users.filter(u => {
    const matchesSearch = u.fullName.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          u.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          u.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = roleFilter ? u.role === roleFilter : true;
    return matchesSearch && matchesRole;
  });

  const handleOpenAdd = () => {
    setFormData({
      username: '',
      fullName: '',
      role: 'giaovien',
      email: '',
      phone: '',
      department: 'Tổ chuyên môn 1-2-3',
      password: '123'
    });
    setErrorMessage('');
    setShowAddModal(true);
  };

  const handleOpenEdit = (user: User) => {
    setFormData({
      username: user.username,
      fullName: user.fullName,
      role: user.role,
      email: user.email,
      phone: user.phone,
      department: user.department,
    });
    setEditingUserId(user.id);
    setErrorMessage('');
    setShowEditModal(true);
  };

  const handleSaveAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.username || !formData.fullName || !formData.email) {
      setErrorMessage('Vui lòng điền đầy đủ các thông tin bắt buộc (*)');
      return;
    }

    // Check if username already exists
    if (users.some(u => u.username.toLowerCase() === formData.username?.trim().toLowerCase())) {
      setErrorMessage('Tên đăng nhập này đã tồn tại!');
      return;
    }

    const newUser: User = {
      id: 'U' + (users.length + 1).toString().padStart(2, '0'),
      username: formData.username.trim(),
      fullName: formData.fullName.trim(),
      role: formData.role as any,
      roleLabel: getRoleLabel(formData.role as any),
      email: formData.email.trim(),
      phone: formData.phone || '',
      department: formData.department || '',
      status: 'active',
      createdAt: new Date().toISOString().split('T')[0]
    };

    onAddUser(newUser);
    setShowAddModal(false);
  };

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.email || !editingUserId) {
      setErrorMessage('Vui lòng điền đầy đủ thông tin bắt buộc (*)');
      return;
    }

    onUpdateUser(editingUserId, {
      fullName: formData.fullName.trim(),
      role: formData.role as any,
      roleLabel: getRoleLabel(formData.role as any),
      email: formData.email.trim(),
      phone: formData.phone || '',
      department: formData.department || ''
    });

    setShowEditModal(false);
  };

  const toggleUserLock = (user: User) => {
    const newStatus = user.status === 'active' ? 'locked' : 'active';
    onUpdateUser(user.id, { status: newStatus });
  };

  const handleResetPassword = (userId: string) => {
    onUpdateUser(userId, { password: '123' });
    alert('Đã khôi phục mật khẩu mặc định thành công: 123');
  };

  const getRoleLabel = (role: string) => {
    switch(role) {
      case 'admin': return 'Hiệu trưởng (Admin)';
      case 'phoht': return 'Phó Hiệu trưởng';
      case 'totruong': return 'Tổ trưởng chuyên môn';
      case 'giaovien': return 'Giáo viên';
      case 'vanphong': return 'Nhân viên Văn phòng';
      case 'thietbi': return 'Nhân viên Thiết bị';
      default: return 'Người dùng';
    }
  };

  return (
    <div className="space-y-6" id="accounts-module">
      <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
          <div>
            <h2 className="text-lg font-bold text-gray-900" id="title-user-list">Danh sách tài khoản nội bộ</h2>
            <p className="text-xs text-gray-500">Chỉ Hiệu trưởng có quyền thêm mới, phân quyền, khóa hoặc khôi phục mật khẩu giáo viên.</p>
          </div>
          <button
            id="add-user-modal-trigger"
            onClick={handleOpenAdd}
            className="flex items-center gap-1.5 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold transition cursor-pointer self-start"
          >
            <UserPlus size={16} /> Thêm tài khoản mới
          </button>
        </div>

        {/* Filters Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-6">
          <div className="relative">
            <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400 pointer-events-none">
              <Search size={16} />
            </span>
            <input
              id="account-search-input"
              type="text"
              placeholder="Tìm theo họ tên, username, email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/10 focus:border-indigo-500 text-xs text-gray-800"
            />
          </div>

          <select
            id="role-filter-select"
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            className="px-3 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/10 focus:border-indigo-500 text-xs text-gray-700 bg-white"
          >
            <option value="">Lọc theo vai trò (Tất cả)</option>
            <option value="admin">Hiệu trưởng</option>
            <option value="phoht">Phó Hiệu trưởng</option>
            <option value="totruong">Tổ trưởng chuyên môn</option>
            <option value="giaovien">Giáo viên</option>
            <option value="vanphong">Nhân viên Văn phòng</option>
            <option value="thietbi">Nhân viên Thiết bị</option>
          </select>
        </div>

        {/* Table Area */}
        <div className="overflow-x-auto border border-gray-100 rounded-xl">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 border-b border-gray-100 text-gray-600 font-bold">
                <th className="p-4">Tài khoản (ID)</th>
                <th className="p-4">Họ và tên</th>
                <th className="p-4">Phân quyền</th>
                <th className="p-4">Tổ chuyên môn</th>
                <th className="p-4">Email / SĐT</th>
                <th className="p-4">Trạng thái</th>
                <th className="p-4 text-center">Hành động</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 text-gray-700">
              {filteredUsers.map((u) => (
                <tr key={u.id} className="hover:bg-slate-50/50">
                  <td className="p-4">
                    <span className="font-bold text-gray-900 block">{u.username}</span>
                    <span className="text-[10px] text-gray-400">Mã: {u.id}</span>
                  </td>
                  <td className="p-4 font-semibold text-gray-800">{u.fullName}</td>
                  <td className="p-4">
                    <span className="bg-indigo-50 text-indigo-700 font-semibold px-2 py-0.5 rounded-full text-[10px]">
                      {u.roleLabel}
                    </span>
                  </td>
                  <td className="p-4 text-gray-500">{u.department || '---'}</td>
                  <td className="p-4">
                    <span className="block text-gray-600">{u.email}</span>
                    <span className="text-gray-400 text-[10px] block mt-0.5">{u.phone}</span>
                  </td>
                  <td className="p-4">
                    {u.status === 'active' ? (
                      <span className="bg-emerald-50 text-emerald-700 font-semibold px-2 py-0.5 rounded-full text-[10px] inline-flex items-center gap-1">
                        <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></span> Hoạt động
                      </span>
                    ) : (
                      <span className="bg-rose-50 text-rose-700 font-semibold px-2 py-0.5 rounded-full text-[10px] inline-flex items-center gap-1">
                        <span className="w-1.5 h-1.5 bg-rose-500 rounded-full"></span> Bị khóa
                      </span>
                    )}
                  </td>
                  <td className="p-4">
                    <div className="flex items-center justify-center gap-2">
                      <button
                        onClick={() => handleOpenEdit(u)}
                        className="p-1.5 bg-gray-50 hover:bg-indigo-50 text-gray-500 hover:text-indigo-600 rounded-lg transition cursor-pointer"
                        title="Sửa thông tin"
                      >
                        <Edit size={14} />
                      </button>
                      <button
                        onClick={() => toggleUserLock(u)}
                        className={`p-1.5 rounded-lg transition cursor-pointer ${
                          u.status === 'active' 
                            ? 'bg-rose-50 hover:bg-rose-100 text-rose-600' 
                            : 'bg-emerald-50 hover:bg-emerald-100 text-emerald-600'
                        }`}
                        title={u.status === 'active' ? 'Khóa tài khoản' : 'Mở khóa tài khoản'}
                      >
                        {u.status === 'active' ? <Lock size={14} /> : <Unlock size={14} />}
                      </button>
                      <button
                        onClick={() => handleResetPassword(u.id)}
                        className="p-1.5 bg-gray-50 hover:bg-amber-50 text-gray-500 hover:text-amber-600 rounded-lg transition cursor-pointer"
                        title="Reset mật khẩu về mặc định (123)"
                      >
                        <Key size={14} />
                      </button>
                      {u.username !== 'admin' && (
                        <button
                          onClick={() => { if(confirm('Bạn có chắc chắn muốn xóa tài khoản này?')) onDeleteUser(u.id); }}
                          className="p-1.5 bg-gray-50 hover:bg-rose-50 text-gray-400 hover:text-rose-600 rounded-lg transition cursor-pointer"
                          title="Xóa tài khoản"
                        >
                          <Trash2 size={14} />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Modals */}
      {(showAddModal || showEditModal) && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in" id="user-form-modal">
          <div className="bg-white rounded-3xl w-full max-w-md border border-gray-100 overflow-hidden shadow-2xl">
            <div className="px-5 py-4 bg-slate-50 border-b border-gray-100 flex items-center justify-between">
              <h3 className="font-bold text-gray-900 text-sm">
                {showAddModal ? 'Thêm tài khoản nội bộ mới' : 'Chỉnh sửa tài khoản'}
              </h3>
              <button 
                onClick={() => { setShowAddModal(false); setShowEditModal(false); }}
                className="text-gray-400 hover:text-gray-600"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={showAddModal ? handleSaveAdd : handleSaveEdit} className="p-5 space-y-4">
              {errorMessage && (
                <div className="p-3 bg-rose-50 text-rose-700 text-xs rounded-xl font-medium">
                  {errorMessage}
                </div>
              )}

              {showAddModal && (
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5">Tên đăng nhập (username) *</label>
                  <input
                    type="text"
                    value={formData.username}
                    onChange={(e) => setFormData({...formData, username: e.target.value})}
                    placeholder="Nhập tên đăng nhập viết liền không dấu..."
                    className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 text-xs"
                    required
                  />
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">Họ và tên giáo viên *</label>
                <input
                  type="text"
                  value={formData.fullName}
                  onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                  placeholder="Nhập họ tên đầy đủ..."
                  className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 text-xs"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5">Phân quyền vai trò *</label>
                  <select
                    value={formData.role}
                    onChange={(e) => setFormData({...formData, role: e.target.value as any})}
                    className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 text-xs bg-white text-gray-800"
                  >
                    <option value="admin">Hiệu trưởng (Admin)</option>
                    <option value="phoht">Phó Hiệu trưởng</option>
                    <option value="totruong">Tổ trưởng chuyên môn</option>
                    <option value="giaovien">Giáo viên</option>
                    <option value="vanphong">Nhân viên Văn phòng</option>
                    <option value="thietbi">Nhân viên Thiết bị</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5">Tổ chuyên môn</label>
                  <select
                    value={formData.department}
                    onChange={(e) => setFormData({...formData, department: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 text-xs bg-white text-gray-800"
                  >
                    <option value="Ban Giám hiệu">Ban Giám hiệu</option>
                    <option value="Tổ chuyên môn 1-2-3">Tổ chuyên môn 1-2-3</option>
                    <option value="Tổ chuyên môn 4-5">Tổ chuyên môn 4-5</option>
                    <option value="Tổ bộ môn">Tổ bộ môn (Anh, Tin, Nhạc...)</option>
                    <option value="Tổ văn phòng">Tổ văn phòng</option>
                    <option value="Tổ thiết bị">Tổ thiết bị</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">Email liên hệ *</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  placeholder="giaovien@school.edu.vn"
                  className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 text-xs"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">Số điện thoại di động</label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  placeholder="09xxxxxxxx"
                  className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 text-xs"
                />
              </div>

              <div className="pt-4 border-t border-gray-100 flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => { setShowAddModal(false); setShowEditModal(false); }}
                  className="px-4 py-2 border border-gray-200 hover:bg-gray-50 text-gray-600 rounded-xl text-xs font-semibold transition"
                >
                  Hủy bỏ
                </button>
                <button
                  id="user-form-submit-btn"
                  type="submit"
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold transition cursor-pointer"
                >
                  Lưu thay đổi
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
