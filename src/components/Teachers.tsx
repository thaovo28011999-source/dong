import React, { useState } from 'react';
import { TeacherProfile, Certificate, User } from '../types';
import { Search, GraduationCap, Award, ShieldAlert, FileText, Download, UserCheck, Plus, Trash2, Calendar, Mail, MapPin, BarChart3 } from 'lucide-react';

interface TeachersProps {
  currentUser: User;
  teachers: TeacherProfile[];
  certificates: Certificate[];
  onAddTeacher: (teacher: TeacherProfile) => void;
  onUpdateTeacher: (id: string, updatedFields: Partial<TeacherProfile>) => void;
  onDeleteTeacher: (id: string) => void;
  onAddCertificate: (cert: Certificate) => void;
  onDeleteCertificate: (id: string) => void;
  onViewStats?: (teacherName: string) => void;
}

export default function Teachers({
  currentUser,
  teachers,
  certificates,
  onAddTeacher,
  onUpdateTeacher,
  onDeleteTeacher,
  onAddCertificate,
  onDeleteCertificate,
  onViewStats
}: TeachersProps) {
  const [activeTab, setActiveTab] = useState<'profiles' | 'certs'>('profiles');
  const [searchProfile, setSearchProfile] = useState('');
  const [deptFilter, setDeptFilter] = useState('');
  
  // Modals
  const [selectedTeacher, setSelectedTeacher] = useState<TeacherProfile | null>(null);
  const [showAddTeacherModal, setShowAddTeacherModal] = useState(false);
  const [showAddCertModal, setShowAddCertModal] = useState(false);
  const [editingTeacherId, setEditingTeacherId] = useState<string | null>(null);

  // Form States
  const [teacherForm, setTeacherForm] = useState<Partial<TeacherProfile>>({
    fullName: '',
    gender: 'Nữ',
    dob: '',
    phone: '',
    email: '',
    address: '',
    position: 'Giáo viên',
    department: 'Tổ chuyên môn 1-2-3',
    degree: 'Đại học Sư phạm',
    entryDate: '',
    history: '',
    rewards: '',
    discipline: 'Không',
    notes: ''
  });

  const [certForm, setCertForm] = useState<Partial<Certificate>>({
    teacherId: '',
    certType: 'Chứng chỉ ngoại ngữ',
    certName: '',
    issuer: '',
    issueDate: '',
    expiryDate: '',
    notes: ''
  });

  // Filters for staff profiles
  const filteredTeachers = teachers.filter(t => {
    const matchesSearch = t.fullName.toLowerCase().includes(searchProfile.toLowerCase()) || 
                          t.email.toLowerCase().includes(searchProfile.toLowerCase()) ||
                          t.position.toLowerCase().includes(searchProfile.toLowerCase());
    const matchesDept = deptFilter ? t.department === deptFilter : true;
    return matchesSearch && matchesDept;
  });

  const canEditProfile = (t: TeacherProfile) => {
    if (currentUser.role === 'admin') return true;
    const correspondingTeacherId = currentUser.id.replace('U', 'T');
    if (t.id === correspondingTeacherId) return true;
    if (t.email && t.email.toLowerCase() === currentUser.email?.toLowerCase()) return true;
    return false;
  };

  const handleOpenAddModal = () => {
    setEditingTeacherId(null);
    setTeacherForm({
      fullName: '',
      gender: 'Nữ',
      dob: '',
      phone: '',
      email: '',
      address: '',
      position: 'Giáo viên',
      department: 'Tổ chuyên môn 1-2-3',
      degree: 'Đại học Sư phạm',
      entryDate: '',
      history: '',
      rewards: '',
      discipline: 'Không',
      notes: ''
    });
    setShowAddTeacherModal(true);
  };

  const handleOpenEditModal = (t: TeacherProfile) => {
    setEditingTeacherId(t.id);
    setTeacherForm({
      fullName: t.fullName,
      gender: t.gender,
      dob: t.dob,
      phone: t.phone,
      email: t.email,
      address: t.address,
      position: t.position,
      department: t.department,
      degree: t.degree,
      entryDate: t.entryDate,
      history: t.history,
      rewards: t.rewards,
      discipline: t.discipline,
      notes: t.notes
    });
    setShowAddTeacherModal(true);
  };

  const handleSaveTeacher = (e: React.FormEvent) => {
    e.preventDefault();
    if (!teacherForm.fullName || !teacherForm.email) return;

    if (editingTeacherId) {
      onUpdateTeacher(editingTeacherId, {
        fullName: teacherForm.fullName,
        gender: teacherForm.gender as any,
        dob: teacherForm.dob || '',
        phone: teacherForm.phone || '',
        email: teacherForm.email,
        address: teacherForm.address || '',
        position: teacherForm.position || 'Giáo viên',
        department: teacherForm.department || 'Tổ chuyên môn 1-2-3',
        degree: teacherForm.degree || 'Đại học',
        entryDate: teacherForm.entryDate || '',
        history: teacherForm.history || '',
        rewards: teacherForm.rewards || '',
        discipline: teacherForm.discipline || 'Không',
        notes: teacherForm.notes || ''
      });
      alert('Đã cập nhật thông tin hồ sơ cán bộ thành công!');
    } else {
      const newTeacher: TeacherProfile = {
        id: 'T' + (teachers.length + 1).toString().padStart(2, '0'),
        fullName: teacherForm.fullName,
        gender: teacherForm.gender as any,
        dob: teacherForm.dob || '',
        phone: teacherForm.phone || '',
        email: teacherForm.email,
        address: teacherForm.address || '',
        position: teacherForm.position || 'Giáo viên',
        department: teacherForm.department || 'Tổ chuyên môn 1-2-3',
        degree: teacherForm.degree || 'Đại học',
        entryDate: teacherForm.entryDate || '',
        history: teacherForm.history || '',
        rewards: teacherForm.rewards || '',
        discipline: teacherForm.discipline || 'Không',
        notes: teacherForm.notes || ''
      };

      onAddTeacher(newTeacher);
      alert('Đã thêm hồ sơ giáo viên mới thành công!');
    }
    setShowAddTeacherModal(false);
  };

  const handleSaveCert = (e: React.FormEvent) => {
    e.preventDefault();
    if (!certForm.teacherId || !certForm.certName) return;

    const matchedTeacher = teachers.find(t => t.id === certForm.teacherId);
    if (!matchedTeacher) return;

    const newCert: Certificate = {
      id: 'C' + (certificates.length + 1).toString().padStart(2, '0'),
      teacherId: certForm.teacherId,
      teacherName: matchedTeacher.fullName,
      certType: certForm.certType || 'Khác',
      certName: certForm.certName,
      issuer: certForm.issuer || 'Sở GD&ĐT',
      issueDate: certForm.issueDate || '',
      expiryDate: certForm.expiryDate || undefined,
      status: 'valid',
      notes: certForm.notes || ''
    };

    onAddCertificate(newCert);
    setShowAddCertModal(false);
  };

  const handleExportExcel = () => {
    alert('Mô phỏng: Đang kết xuất và tải xuống danh sách cán bộ văn bằng ra tệp Excel...');
  };

  return (
    <div className="space-y-6" id="teachers-workspace-root">
      {/* Tabs Head */}
      <div className="flex border-b border-gray-100 bg-white p-2 rounded-2xl gap-2 shadow-xs">
        <button
          onClick={() => setActiveTab('profiles')}
          className={`flex-1 md:flex-initial flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold transition cursor-pointer ${
            activeTab === 'profiles' ? 'bg-indigo-600 text-white shadow-sm shadow-indigo-100' : 'text-gray-500 hover:text-gray-900 hover:bg-slate-50'
          }`}
          id="tab-profiles-trigger"
        >
          <UserCheck size={16} /> Hồ sơ Cán bộ Giáo viên ({teachers.length})
        </button>
        <button
          onClick={() => setActiveTab('certs')}
          className={`flex-1 md:flex-initial flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold transition cursor-pointer ${
            activeTab === 'certs' ? 'bg-indigo-600 text-white shadow-sm shadow-indigo-100' : 'text-gray-500 hover:text-gray-900 hover:bg-slate-50'
          }`}
          id="tab-certs-trigger"
        >
          <GraduationCap size={16} /> Văn bằng & Chứng chỉ ({certificates.length})
        </button>
      </div>

      {activeTab === 'profiles' ? (
        // PROFILES VIEW
        <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm space-y-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 flex-1">
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400 pointer-events-none">
                  <Search size={16} />
                </span>
                <input
                  type="text"
                  placeholder="Tìm theo họ tên, chức vụ..."
                  value={searchProfile}
                  onChange={(e) => setSearchProfile(e.target.value)}
                  className="w-full pl-9 pr-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/10 focus:border-indigo-500 text-xs text-gray-800"
                />
              </div>

              <select
                value={deptFilter}
                onChange={(e) => setDeptFilter(e.target.value)}
                className="px-3 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/10 focus:border-indigo-500 text-xs text-gray-700 bg-white"
              >
                <option value="">Lọc theo tổ chuyên môn (Tất cả)</option>
                <option value="Ban Giám hiệu">Ban Giám hiệu</option>
                <option value="Tổ chuyên môn 1-2-3">Tổ chuyên môn 1-2-3</option>
                <option value="Tổ chuyên môn 4-5">Tổ chuyên môn 4-5</option>
                <option value="Tổ bộ môn">Tổ bộ môn</option>
              </select>
            </div>

            {currentUser.role === 'admin' && (
              <button
                id="add-teacher-trigger"
                onClick={handleOpenAddModal}
                className="flex items-center gap-1.5 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold transition cursor-pointer self-start"
              >
                <Plus size={16} /> Thêm hồ sơ giáo viên
              </button>
            )}
          </div>

          {/* Cards list */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredTeachers.map((t) => (
              <div key={t.id} className="border border-gray-100 hover:border-indigo-100 rounded-2xl p-4 transition flex flex-col justify-between hover:shadow-md hover:shadow-slate-50 relative group">
                <div className="space-y-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <span className="text-[10px] bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded-full font-bold">
                        {t.department}
                      </span>
                      <h4 className="text-sm font-bold text-gray-900 mt-2">{t.fullName}</h4>
                      <p className="text-xs text-gray-500 font-medium">{t.position} - Trình độ: {t.degree}</p>
                    </div>
                    <span className="text-xs font-semibold text-gray-400">#{t.id}</span>
                  </div>

                  <div className="space-y-1.5 text-xs text-gray-600 border-t border-gray-50 pt-2.5">
                    <div className="flex items-center gap-1.5">
                      <Mail size={12} className="text-gray-400" />
                      <span>{t.email}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Calendar size={12} className="text-gray-400" />
                      <span>Vào ngành: {t.entryDate || 'Chưa cập nhật'}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between mt-4 border-t border-gray-50 pt-3">
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setSelectedTeacher(t)}
                      className="text-xs font-bold text-indigo-600 hover:text-indigo-700 flex items-center gap-1 cursor-pointer"
                    >
                      Xem chi tiết hồ sơ
                    </button>
                    {canEditProfile(t) && (
                      <button
                        onClick={() => handleOpenEditModal(t)}
                        className="text-xs font-bold text-teal-600 hover:text-teal-700 flex items-center gap-1 cursor-pointer"
                      >
                        Sửa hồ sơ
                      </button>
                    )}
                  </div>
                  {currentUser.role === 'admin' && (
                    <button
                      onClick={() => { if(confirm('Bạn có muốn xóa hồ sơ cán bộ này?')) onDeleteTeacher(t.id); }}
                      className="p-1 text-gray-300 hover:text-rose-600 rounded-lg transition opacity-0 group-hover:opacity-100 cursor-pointer"
                      title="Xóa hồ sơ"
                    >
                      <Trash2 size={14} />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        // CERTIFICATES VIEW
        <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm space-y-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider flex items-center gap-2">
                <GraduationCap className="text-indigo-600" size={18} /> Kho văn bằng, chứng chỉ số hóa
              </h3>
              <p className="text-xs text-gray-500 mt-1">Quản lý và cảnh báo thời hạn chứng chỉ Tin học, Tiếng Anh và Nghiệp vụ sư phạm của trường.</p>
            </div>

            <div className="flex items-center gap-2 self-start">
              <button
                onClick={handleExportExcel}
                className="flex items-center gap-1.5 px-3.5 py-2 border border-gray-200 hover:bg-gray-50 text-gray-600 rounded-xl text-xs font-semibold transition cursor-pointer"
              >
                <Download size={14} /> Xuất Excel
              </button>
              {currentUser.role === 'admin' && (
                <button
                  onClick={() => setShowAddCertModal(true)}
                  className="flex items-center gap-1.5 px-3.5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold transition cursor-pointer"
                >
                  <Plus size={14} /> Số hóa chứng chỉ
                </button>
              )}
            </div>
          </div>

          {/* Certificate Warning Panel */}
          <div className="p-4 bg-amber-50/60 border border-amber-100 rounded-2xl flex items-start gap-3">
            <ShieldAlert size={18} className="text-amber-600 shrink-0 mt-0.5 animate-pulse" />
            <div>
              <span className="text-xs font-bold text-amber-900 block">Cảnh báo chứng chỉ sắp hết hạn</span>
              <p className="text-[11px] text-amber-700 mt-0.5">
                Hệ thống phát hiện có 1 chứng chỉ ngoại ngữ sắp hết hiệu lực trong vòng 30 ngày (IELTS của giáo viên Bùi Tuyết Mai). Vui lòng gửi thông báo yêu cầu gia hạn/thi lại.
              </p>
            </div>
          </div>

          {/* Certificates Table */}
          <div className="overflow-x-auto border border-gray-100 rounded-xl">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-50 border-b border-gray-100 text-gray-600 font-bold">
                  <th className="p-4">Họ tên giáo viên</th>
                  <th className="p-4">Loại văn bằng</th>
                  <th className="p-4">Tên văn bằng / chứng chỉ</th>
                  <th className="p-4">Cơ quan cấp</th>
                  <th className="p-4">Ngày cấp</th>
                  <th className="p-4">Ngày hết hạn</th>
                  <th className="p-4 text-center">Hành động</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50 text-gray-700">
                {certificates.map((c) => (
                  <tr key={c.id} className="hover:bg-slate-50/50">
                    <td className="p-4 font-bold text-gray-900">{c.teacherName}</td>
                    <td className="p-4">{c.certType}</td>
                    <td className="p-4 font-semibold text-indigo-700">{c.certName}</td>
                    <td className="p-4 text-gray-500">{c.issuer}</td>
                    <td className="p-4">{c.issueDate}</td>
                    <td className="p-4">
                      {c.expiryDate ? (
                        c.status === 'expiring' ? (
                          <span className="text-amber-600 font-bold bg-amber-50 px-2 py-0.5 rounded">
                            {c.expiryDate} (Sắp hết hạn)
                          </span>
                        ) : (
                          <span className="text-gray-500">{c.expiryDate}</span>
                        )
                      ) : (
                        <span className="text-gray-400">Không thời hạn</span>
                      )}
                    </td>
                    <td className="p-4 text-center">
                      {currentUser.role === 'admin' ? (
                        <button
                          onClick={() => { if(confirm('Bạn muốn xóa bản ghi chứng chỉ này?')) onDeleteCertificate(c.id); }}
                          className="p-1.5 hover:bg-rose-50 text-gray-400 hover:text-rose-600 rounded-lg transition cursor-pointer"
                          title="Xóa bản ghi"
                        >
                          <Trash2 size={14} />
                        </button>
                      ) : (
                        <span className="text-gray-400 italic">Không có quyền</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Detail Modal for Selected Teacher */}
      {selectedTeacher && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl w-full max-w-lg border border-gray-100 overflow-hidden shadow-2xl animate-scale-up">
            <div className="px-5 py-4 bg-slate-50 border-b border-gray-100 flex items-center justify-between">
              <h3 className="font-bold text-gray-900 text-sm">HỒ SƠ CÁ NHÂN CHI TIẾT</h3>
              <button onClick={() => setSelectedTeacher(null)} className="text-gray-400 hover:text-gray-600">
                ✕
              </button>
            </div>

            <div className="p-6 space-y-4 max-h-[500px] overflow-y-auto text-xs text-gray-700">
              <div className="flex items-center gap-4 border-b border-gray-50 pb-4">
                <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center font-bold text-lg">
                  {selectedTeacher.fullName.charAt(0)}
                </div>
                <div>
                  <h2 className="text-sm font-bold text-gray-900">{selectedTeacher.fullName}</h2>
                  <p className="text-xs text-indigo-600 font-semibold">{selectedTeacher.position} ({selectedTeacher.department})</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className="font-bold block text-gray-500 uppercase text-[10px]">Ngày sinh</span>
                  <span className="block font-medium mt-1">{selectedTeacher.dob}</span>
                </div>
                <div>
                  <span className="font-bold block text-gray-500 uppercase text-[10px]">Giới tính</span>
                  <span className="block font-medium mt-1">{selectedTeacher.gender}</span>
                </div>
                <div>
                  <span className="font-bold block text-gray-500 uppercase text-[10px]">Email</span>
                  <span className="block font-medium mt-1">{selectedTeacher.email}</span>
                </div>
                <div>
                  <span className="font-bold block text-gray-500 uppercase text-[10px]">SĐT liên hệ</span>
                  <span className="block font-medium mt-1">{selectedTeacher.phone}</span>
                </div>
              </div>

              <div>
                <span className="font-bold block text-gray-500 uppercase text-[10px]">Địa chỉ cư trú</span>
                <span className="block font-medium mt-1 flex items-center gap-1">
                  <MapPin size={12} className="text-gray-400" /> {selectedTeacher.address}
                </span>
              </div>

              <div>
                <span className="font-bold block text-gray-500 uppercase text-[10px]">Quá trình công tác</span>
                <p className="mt-1 bg-slate-50 p-2.5 rounded-xl text-gray-600 italic leading-relaxed">{selectedTeacher.history || 'Chưa có thông tin'}</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-emerald-50/50 p-3 rounded-2xl border border-emerald-100">
                  <span className="font-bold text-emerald-800 text-[10px] flex items-center gap-1">
                    <Award size={12} /> THÀNH TÍCH, KHEN THƯỞNG
                  </span>
                  <span className="block mt-1 text-emerald-950">{selectedTeacher.rewards || 'Không'}</span>
                </div>
                <div className="bg-rose-50/50 p-3 rounded-2xl border border-rose-100">
                  <span className="font-bold text-rose-800 text-[10px] flex items-center gap-1">
                    <ShieldAlert size={12} /> KỶ LUẬT
                  </span>
                  <span className="block mt-1 text-rose-950">{selectedTeacher.discipline || 'Không'}</span>
                </div>
              </div>

              <div className="pt-4 border-t border-gray-50 flex items-center justify-end gap-2 text-xs">
                {onViewStats && (
                  <button
                    onClick={() => {
                      onViewStats(selectedTeacher.fullName);
                      setSelectedTeacher(null);
                    }}
                    className="mr-auto px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold cursor-pointer transition flex items-center gap-1.5"
                  >
                    <BarChart3 size={14} /> Thống kê & Báo cáo hoạt động
                  </button>
                )}
                {canEditProfile(selectedTeacher) && (
                  <button
                    onClick={() => {
                      handleOpenEditModal(selectedTeacher);
                      setSelectedTeacher(null);
                    }}
                    className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold cursor-pointer transition flex items-center gap-1.5"
                  >
                    Chỉnh sửa hồ sơ
                  </button>
                )}
                <button
                  onClick={() => setSelectedTeacher(null)}
                  className="px-4 py-2 border border-gray-200 hover:bg-gray-50 text-gray-600 rounded-xl font-semibold cursor-pointer"
                >
                  Đóng
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add Teacher Modal */}
      {showAddTeacherModal && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl w-full max-w-lg border border-gray-100 overflow-hidden shadow-2xl">
            <div className="px-5 py-4 bg-slate-50 border-b border-gray-100 flex items-center justify-between">
              <h3 className="font-bold text-gray-900 text-sm">
                {editingTeacherId ? 'Cập nhật hồ sơ cán bộ giáo viên' : 'Thêm hồ sơ giáo viên mới'}
              </h3>
              <button onClick={() => setShowAddTeacherModal(false)} className="text-gray-400 hover:text-gray-600">✕</button>
            </div>

            <form onSubmit={handleSaveTeacher} className="p-5 space-y-4 max-h-[500px] overflow-y-auto text-xs">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">Họ và tên cán bộ giáo viên *</label>
                <input
                  type="text"
                  value={teacherForm.fullName}
                  onChange={(e) => setTeacherForm({...teacherForm, fullName: e.target.value})}
                  placeholder="Nhập họ tên đầy đủ..."
                  className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5">Giới tính</label>
                  <select
                    value={teacherForm.gender}
                    onChange={(e) => setTeacherForm({...teacherForm, gender: e.target.value as any})}
                    className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none bg-white text-gray-800"
                  >
                    <option value="Nam">Nam</option>
                    <option value="Nữ">Nữ</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5">Ngày sinh</label>
                  <input
                    type="date"
                    value={teacherForm.dob}
                    onChange={(e) => setTeacherForm({...teacherForm, dob: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5">Email *</label>
                  <input
                    type="email"
                    value={teacherForm.email}
                    onChange={(e) => setTeacherForm({...teacherForm, email: e.target.value})}
                    placeholder="email@nguyenhue.edu.vn"
                    className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5">SĐT</label>
                  <input
                    type="tel"
                    value={teacherForm.phone}
                    onChange={(e) => setTeacherForm({...teacherForm, phone: e.target.value})}
                    placeholder="09xxxxxxxx"
                    className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">Địa chỉ</label>
                <input
                  type="text"
                  value={teacherForm.address}
                  onChange={(e) => setTeacherForm({...teacherForm, address: e.target.value})}
                  placeholder="Nhập địa chỉ..."
                  className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5">Chức vụ {currentUser.role !== 'admin' && '(Chỉ Quản trị viên mới được đổi)'}</label>
                  <input
                    type="text"
                    value={teacherForm.position}
                    onChange={(e) => setTeacherForm({...teacherForm, position: e.target.value})}
                    placeholder="Giáo viên chủ nhiệm,..."
                    className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none disabled:bg-gray-50 disabled:text-gray-400 disabled:cursor-not-allowed font-medium"
                    disabled={currentUser.role !== 'admin'}
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5">Trình độ chuyên môn</label>
                  <input
                    type="text"
                    value={teacherForm.degree}
                    onChange={(e) => setTeacherForm({...teacherForm, degree: e.target.value})}
                    placeholder="Đại học sư phạm, Thạc sĩ..."
                    className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">Quá trình công tác</label>
                <textarea
                  value={teacherForm.history}
                  onChange={(e) => setTeacherForm({...teacherForm, history: e.target.value})}
                  placeholder="Nhập quá trình giảng dạy công tác..."
                  rows={2}
                  className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none"
                />
              </div>

              <div className="pt-4 border-t border-gray-100 flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setShowAddTeacherModal(false)}
                  className="px-4 py-2 border border-gray-200 hover:bg-gray-50 text-gray-600 rounded-xl"
                >
                  Hủy bỏ
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold cursor-pointer"
                >
                  {editingTeacherId ? 'Lưu thay đổi' : 'Lưu hồ sơ'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add Certificate Modal */}
      {showAddCertModal && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl w-full max-w-md border border-gray-100 overflow-hidden shadow-2xl">
            <div className="px-5 py-4 bg-slate-50 border-b border-gray-100 flex items-center justify-between">
              <h3 className="font-bold text-gray-900 text-sm">Số hóa chứng chỉ giáo viên</h3>
              <button onClick={() => setShowAddCertModal(false)} className="text-gray-400 hover:text-gray-600">✕</button>
            </div>

            <form onSubmit={handleSaveCert} className="p-5 space-y-4 text-xs">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">Chọn giáo viên thụ hưởng *</label>
                <select
                  value={certForm.teacherId}
                  onChange={(e) => setCertForm({...certForm, teacherId: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none bg-white text-gray-800"
                  required
                >
                  <option value="">-- Chọn giáo viên --</option>
                  {teachers.map(t => (
                    <option key={t.id} value={t.id}>{t.fullName}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">Loại văn bằng / chứng chỉ</label>
                <select
                  value={certForm.certType}
                  onChange={(e) => setCertForm({...certForm, certType: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none bg-white text-gray-800"
                >
                  <option value="Chứng chỉ tiếng Anh">Chứng chỉ tiếng Anh (IELTS, TOEIC...)</option>
                  <option value="Chứng chỉ Tin học">Chứng chỉ Tin học (MOS, IC3...)</option>
                  <option value="Chứng chỉ quản lý">Nghiệp vụ Quản lý Giáo dục</option>
                  <option value="Bằng chuyên môn">Bằng cử nhân/Thạc sĩ/Tiến sĩ</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">Tên chứng chỉ chính xác *</label>
                <input
                  type="text"
                  value={certForm.certName}
                  onChange={(e) => setCertForm({...certForm, certName: e.target.value})}
                  placeholder="Ví dụ: IELTS Academic 7.5..."
                  className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5">Đơn vị cấp</label>
                  <input
                    type="text"
                    value={certForm.issuer}
                    onChange={(e) => setCertForm({...certForm, issuer: e.target.value})}
                    placeholder="Ví dụ: IDP, Sở GD,..."
                    className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5">Ngày cấp</label>
                  <input
                    type="date"
                    value={certForm.issueDate}
                    onChange={(e) => setCertForm({...certForm, issueDate: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">Ngày hết hạn (Nếu có)</label>
                <input
                  type="date"
                  value={certForm.expiryDate}
                  onChange={(e) => setCertForm({...certForm, expiryDate: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none"
                />
              </div>

              <div className="pt-4 border-t border-gray-100 flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setShowAddCertModal(false)}
                  className="px-4 py-2 border border-gray-200 hover:bg-gray-50 text-gray-600 rounded-xl"
                >
                  Hủy bỏ
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-semibold cursor-pointer"
                >
                  Số hóa
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
