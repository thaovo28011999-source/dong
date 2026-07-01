import React, { useState } from 'react';
import { User, Document, Task, SchoolSettings, Asset, Student, LeaveRequest } from '../types';
import { 
  FileText, 
  Plus, 
  Trash2, 
  Check, 
  Clock, 
  CheckSquare, 
  TrendingUp, 
  Settings, 
  Download, 
  UserCheck, 
  Building2, 
  AlertTriangle,
  Award,
  HelpCircle,
  FileCheck2
} from 'lucide-react';

interface AdminWorkProps {
  currentUser: User;
  users: User[];
  documents: Document[];
  tasks: Task[];
  settings: SchoolSettings;
  assets: Asset[];
  students: Student[];
  leaveRequests: LeaveRequest[];
  onAddDocument: (doc: Document) => void;
  onAddRuleTask: (task: Task) => void;
  onUpdateTask: (id: string, updatedFields: Partial<Task>) => void;
  onUpdateSettings: (newSettings: SchoolSettings) => void;
}

type AdminTab = 'documents' | 'tasks' | 'reporting' | 'settings';

export default function AdminWork({
  currentUser,
  users,
  documents,
  tasks,
  settings,
  assets,
  students,
  leaveRequests,
  onAddDocument,
  onAddRuleTask,
  onUpdateTask,
  onUpdateSettings
}: AdminWorkProps) {
  const [activeTab, setActiveTab] = useState<AdminTab>('documents');

  // Documents State
  const [showAddDoc, setShowAddDoc] = useState(false);
  const [docForm, setDocForm] = useState({
    docNo: '',
    title: '',
    type: 'incoming',
    sender: '',
    receiver: 'Ban Giám Hiệu',
    summary: '',
    attachment: ''
  });

  // Tasks State
  const [showAddTask, setShowAddTask] = useState(false);
  const [taskForm, setTaskForm] = useState({
    title: '',
    assigneeId: '',
    deadline: '2026-07-02',
    content: ''
  });

  // System Settings State
  const [schoolNameForm, setSchoolNameForm] = useState(settings.schoolName);
  const [academicYearForm, setAcademicYearForm] = useState(settings.academicYear);
  const [principalNameForm, setPrincipalNameForm] = useState(settings.principalName || 'Nguyễn Minh Triết');

  // Filter lists
  const incomingDocs = documents.filter(d => d.type === 'incoming');
  const outgoingDocs = documents.filter(d => d.type === 'outgoing');

  const handleSaveDoc = (e: React.FormEvent) => {
    e.preventDefault();
    if (!docForm.docNo || !docForm.title) return;

    const newDoc: Document = {
      id: 'D' + Date.now().toString().slice(-4),
      docNumber: docForm.docNo,
      title: docForm.title,
      type: docForm.type as any,
      category: 'Chỉ thị',
      issueDate: new Date().toISOString().split('T')[0],
      sender: docForm.sender || 'Sở GD&ĐT',
      receiver: docForm.receiver,
      notes: docForm.summary,
      status: 'pending',
      fileUrl: docForm.attachment || undefined
    };

    onAddDocument(newDoc);
    setShowAddDoc(false);
    setDocForm({
      docNo: '',
      title: '',
      type: 'incoming',
      sender: '',
      receiver: 'Ban Giám Hiệu',
      summary: '',
      attachment: ''
    });
  };

  const handleSaveTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!taskForm.title || !taskForm.assigneeId) return;

    const matchedUser = users.find(u => u.id === taskForm.assigneeId);
    if (!matchedUser) return;

    const newTask: Task = {
      id: 'TSK' + Date.now().toString().slice(-4),
      title: taskForm.title,
      description: taskForm.content,
      assignedToId: matchedUser.id,
      assignedToName: matchedUser.fullName,
      assignedToRole: matchedUser.roleLabel,
      deadline: taskForm.deadline,
      status: 'processing',
      createdAt: new Date().toISOString().split('T')[0],
      creatorName: currentUser.fullName
    };

    onAddRuleTask(newTask);
    setShowAddTask(false);
    setTaskForm({
      title: '',
      assigneeId: '',
      deadline: '2026-07-02',
      content: ''
    });
  };

  const handleUpdateTaskStatus = (taskId: string, statusValue: 'completed' | 'processing') => {
    onUpdateTask(taskId, {
      status: statusValue
    });
  };

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    if (!schoolNameForm.trim() || !principalNameForm.trim()) return;

    onUpdateSettings({
      schoolName: schoolNameForm.trim(),
      academicYear: academicYearForm,
      principalName: principalNameForm.trim()
    });
    alert('Đã cập nhật cấu hình hệ thống thành công! Tên trường và Hiệu trưởng mới đã áp dụng toàn diện.');
  };

  // Computing stats for Reporting tab
  const totalUsersCount = users.length;
  const leaveCount = leaveRequests.length;
  const pendingLeaves = leaveRequests.filter(l => l.status === 'pending').length;
  const completedTasksCount = tasks.filter(t => t.status === 'completed').length;
  const totalTasksCount = tasks.length || 1;
  const taskProgressPct = Math.round((completedTasksCount / totalTasksCount) * 100);

  return (
    <div className="space-y-6" id="admin-work-root">
      {/* Tab Selectors */}
      <div className="flex border-b border-gray-100 bg-white p-2 rounded-2xl gap-2 shadow-xs">
        <button
          onClick={() => setActiveTab('documents')}
          className={`flex-1 md:flex-initial flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold transition cursor-pointer ${
            activeTab === 'documents' ? 'bg-indigo-600 text-white shadow-sm' : 'text-gray-500 hover:bg-slate-50'
          }`}
        >
          <FileText size={16} /> Số hóa Công văn Đi/Đến ({documents.length})
        </button>
        <button
          onClick={() => setActiveTab('tasks')}
          className={`flex-1 md:flex-initial flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold transition cursor-pointer ${
            activeTab === 'tasks' ? 'bg-indigo-600 text-white shadow-sm' : 'text-gray-500 hover:bg-slate-50'
          }`}
        >
          <CheckSquare size={16} /> Giao việc & Điều hành ({tasks.length})
        </button>
        <button
          onClick={() => setActiveTab('reporting')}
          className={`flex-1 md:flex-initial flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold transition cursor-pointer ${
            activeTab === 'reporting' ? 'bg-indigo-600 text-white shadow-sm' : 'text-gray-500 hover:bg-slate-50'
          }`}
        >
          <TrendingUp size={16} /> Báo cáo thống kê hiệu suất
        </button>
        {currentUser.role === 'admin' && (
          <button
            onClick={() => setActiveTab('settings')}
            className={`flex-1 md:flex-initial flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold transition cursor-pointer ${
              activeTab === 'settings' ? 'bg-indigo-600 text-white shadow-sm' : 'text-gray-500 hover:bg-slate-50'
            }`}
          >
            <Settings size={16} /> Cấu hình trường học
          </button>
        )}
      </div>

      {/* 1. DOCUMENTS TAB */}
      {activeTab === 'documents' && (
        <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-gray-900 uppercase">Sổ Quản Lý Công Văn Số Hóa</h3>
              <p className="text-xs text-gray-500">Tra cứu công văn, chỉ thị, tờ trình lưu trữ chính xác và bảo mật cao.</p>
            </div>
            {(currentUser.role === 'admin' || currentUser.role === 'vanphong') && (
              <button
                onClick={() => setShowAddDoc(true)}
                className="flex items-center gap-1 px-3 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold transition cursor-pointer"
              >
                <Plus size={14} /> Thêm công văn mới
              </button>
            )}
          </div>

          <div className="space-y-3">
            {documents.map(doc => (
              <div key={doc.id} className="p-4 border border-gray-100 rounded-2xl space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-gray-900">Số ký hiệu: {doc.docNumber}</span>
                    <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold ${
                      doc.type === 'incoming' ? 'bg-indigo-50 text-indigo-700' : 'bg-teal-50 text-teal-700'
                    }`}>
                      {doc.type === 'incoming' ? 'Công văn ĐẾN' : 'Công văn ĐI'}
                    </span>
                  </div>
                  <span className="text-gray-400 font-semibold">{doc.issueDate}</span>
                </div>
                <h4 className="font-bold text-gray-800 text-xs">{doc.title}</h4>
                <p className="text-gray-500 italic">"Tóm tắt: {doc.notes}"</p>
                <div className="flex items-center justify-between border-t border-gray-50 pt-2 text-[10px] text-gray-400">
                  <span>Nơi ban hành: <strong>{doc.sender}</strong> | Người thụ lý: <strong>{doc.receiver}</strong></span>
                  {doc.fileUrl && (
                    <span className="text-indigo-600 font-bold hover:underline cursor-pointer flex items-center gap-1">
                      📄 {doc.fileUrl} (Tải bản scan)
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>

          {showAddDoc && (
            <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4 z-50">
              <div className="bg-white rounded-3xl w-full max-w-md border border-gray-100 overflow-hidden shadow-2xl">
                <div className="px-5 py-4 bg-slate-50 border-b border-gray-100 flex items-center justify-between">
                  <h3 className="font-bold text-gray-900 text-sm">Thêm công văn điện tử mới</h3>
                  <button onClick={() => setShowAddDoc(false)} className="text-gray-400 hover:text-gray-600">✕</button>
                </div>
                <form onSubmit={handleSaveDoc} className="p-5 space-y-4 text-xs">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1.5">Số hiệu văn bản *</label>
                      <input
                        type="text"
                        value={docForm.docNo}
                        onChange={(e) => setDocForm({...docForm, docNo: e.target.value})}
                        placeholder="Số: 15/QĐ-UBND..."
                        className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1.5">Loại công văn</label>
                      <select
                        value={docForm.type}
                        onChange={(e) => setDocForm({...docForm, type: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none bg-white text-gray-800"
                      >
                        <option value="incoming">Công văn ĐẾN</option>
                        <option value="outgoing">Công văn ĐI (Tờ trình, quyết định)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">Tiêu đề công văn chính xác *</label>
                    <input
                      type="text"
                      value={docForm.title}
                      onChange={(e) => setDocForm({...docForm, title: e.target.value})}
                      placeholder="Nhập trích yếu/tiêu đề đầy đủ..."
                      className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1.5">Nơi gửi (Cơ quan cấp)</label>
                      <input
                        type="text"
                        value={docForm.sender}
                        onChange={(e) => setDocForm({...docForm, sender: e.target.value})}
                        placeholder="Sở Giáo dục, Phòng Giáo dục..."
                        className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1.5">Nơi nhận xử lý</label>
                      <input
                        type="text"
                        value={docForm.receiver}
                        onChange={(e) => setDocForm({...docForm, receiver: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">Nội dung tóm tắt cốt lõi</label>
                    <textarea
                      value={docForm.summary}
                      onChange={(e) => setDocForm({...docForm, summary: e.target.value})}
                      placeholder="Mô tả các mốc thời gian và nhiệm vụ của công văn..."
                      rows={2.5}
                      className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">Đính kèm bản quét / Scan (Tên tệp)</label>
                    <input
                      type="text"
                      value={docForm.attachment}
                      onChange={(e) => setDocForm({...docForm, attachment: e.target.value})}
                      placeholder="CongVan_15_QD.pdf..."
                      className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none"
                    />
                  </div>

                  <div className="flex items-center justify-end gap-2.5">
                    <button type="button" onClick={() => setShowAddDoc(false)} className="px-4 py-2 border border-gray-200 hover:bg-gray-50 text-gray-600 rounded-xl">Hủy</button>
                    <button type="submit" className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-semibold cursor-pointer">Lưu công văn</button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </div>
      )}

      {/* 2. TASKS TAB */}
      {activeTab === 'tasks' && (
        <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-gray-900 uppercase">Hệ thống phân công và giám sát công việc</h3>
              <p className="text-xs text-gray-500">Ban giám hiệu giao việc cho giáo viên và theo dõi tiến độ hoàn thành trực tuyến.</p>
            </div>
            {(currentUser.role === 'admin' || currentUser.role === 'phoht') && (
              <button
                onClick={() => setShowAddTask(true)}
                className="flex items-center gap-1 px-3 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold transition cursor-pointer"
              >
                <Plus size={14} /> Giao việc mới
              </button>
            )}
          </div>

          <div className="space-y-4">
            {tasks.map(task => (
              <div key={task.id} className="p-4 border border-gray-100 rounded-2xl space-y-3">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs">
                  <div>
                    <h4 className="font-bold text-gray-900">{task.title}</h4>
                    <p className="text-gray-500 mt-1">Người phụ trách: <strong>{task.assignedToName}</strong> | Hạn chót: <span className="text-rose-600 font-bold">{task.deadline}</span></p>
                  </div>
                  <div>
                    {task.status === 'completed' ? (
                      <span className="bg-emerald-50 text-emerald-700 font-bold px-2.5 py-1 rounded-full text-[10px]">
                        ✓ Hoàn thành xuất sắc
                      </span>
                    ) : (
                      <span className="bg-indigo-50 text-indigo-700 font-semibold px-2.5 py-1 rounded-full text-[10px] animate-pulse">
                        ⌛ Đang thực hiện
                      </span>
                    )}
                  </div>
                </div>

                <p className="text-xs text-gray-600 bg-slate-50 p-2.5 rounded-xl border border-gray-100/50">
                  {task.description}
                </p>

                {/* Status controls for task assignee */}
                {task.assignedToId === currentUser.id && task.status !== 'completed' && (
                  <div className="pt-2 border-t border-gray-50 flex items-center justify-end text-xs">
                    <button 
                      onClick={() => handleUpdateTaskStatus(task.id, 'completed')} 
                      className="px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-[10px] transition font-bold cursor-pointer"
                    >
                      Báo cáo Hoàn thành (100%)
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>

          {showAddTask && (
            <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4 z-50">
              <div className="bg-white rounded-3xl w-full max-w-md border border-gray-100 overflow-hidden shadow-2xl">
                <div className="px-5 py-4 bg-slate-50 border-b border-gray-100 flex items-center justify-between">
                  <h3 className="font-bold text-gray-900 text-sm">Giao nhiệm vụ hành chính mới</h3>
                  <button onClick={() => setShowAddTask(false)} className="text-gray-400 hover:text-gray-600">✕</button>
                </div>
                <form onSubmit={handleSaveTask} className="p-5 space-y-4 text-xs">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">Tên công việc / Nhiệm vụ *</label>
                    <input
                      type="text"
                      value={taskForm.title}
                      onChange={(e) => setTaskForm({...taskForm, title: e.target.value})}
                      placeholder="Ví dụ: Rà soát học bạ lớp 5 năm học cũ..."
                      className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1.5">Người chịu trách nhiệm *</label>
                      <select
                        value={taskForm.assigneeId}
                        onChange={(e) => setTaskForm({...taskForm, assigneeId: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none bg-white text-gray-800"
                        required
                      >
                        <option value="">-- Chọn người nhận việc --</option>
                        {users.map(u => (
                          <option key={u.id} value={u.id}>{u.fullName} ({u.roleLabel})</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1.5">Hạn hoàn thành *</label>
                      <input
                        type="date"
                        value={taskForm.deadline}
                        onChange={(e) => setTaskForm({...taskForm, deadline: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">Yêu cầu nội dung chi tiết</label>
                    <textarea
                      value={taskForm.content}
                      onChange={(e) => setTaskForm({...taskForm, content: e.target.value})}
                      placeholder="Mô tả cụ thể kết quả cần bàn giao..."
                      rows={3.5}
                      className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none"
                    />
                  </div>

                  <div className="flex items-center justify-end gap-2.5">
                    <button type="button" onClick={() => setShowAddTask(false)} className="px-4 py-2 border border-gray-200 hover:bg-gray-50 text-gray-600 rounded-xl">Hủy</button>
                    <button type="submit" className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-semibold cursor-pointer">Giao nhiệm vụ</button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </div>
      )}

      {/* 3. REPORTING & STATISTICS TAB */}
      {activeTab === 'reporting' && (
        <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm space-y-6">
          <div>
            <h3 className="text-sm font-bold text-gray-900 uppercase">Thống kê đo lường chất lượng</h3>
            <p className="text-xs text-gray-500">Tổng hợp các chỉ số hoạt động sư phạm, cơ sở vật chất và hồ sơ chuyên môn của trường.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Report card 1 */}
            <div className="p-4 bg-indigo-50/40 rounded-2xl border border-indigo-100 space-y-2">
              <span className="text-[10px] text-indigo-700 font-bold block uppercase tracking-wider">Hồ sơ công việc</span>
              <div className="flex justify-between items-center">
                <span className="text-2xl font-extrabold text-gray-900">{completedTasksCount}/{totalTasksCount}</span>
                <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-full">{taskProgressPct}% xong</span>
              </div>
              <p className="text-[11px] text-gray-500">Tỷ lệ xử lý các chỉ thị, kế hoạch công tác của Ban Giám hiệu đúng hạn.</p>
            </div>

            {/* Report card 2 */}
            <div className="p-4 bg-teal-50/40 rounded-2xl border border-teal-100 space-y-2">
              <span className="text-[10px] text-teal-700 font-bold block uppercase tracking-wider">Thiết bị & tài sản</span>
              <div className="flex justify-between items-center">
                <span className="text-2xl font-extrabold text-gray-900">
                  {assets.filter(a => a.status === 'good').length}/{assets.length}
                </span>
                <span className="text-xs font-bold text-teal-600 bg-teal-50 px-2.5 py-1 rounded-full">Sử dụng tốt</span>
              </div>
              <p className="text-[11px] text-gray-500">Các hạng mục thiết bị dạy học số hóa, máy chiếu, bảng tương tác.</p>
            </div>

            {/* Report card 3 */}
            <div className="p-4 bg-amber-50/40 rounded-2xl border border-amber-100 space-y-2">
              <span className="text-[10px] text-amber-700 font-bold block uppercase tracking-wider">Giáo viên & Học sinh</span>
              <div className="flex justify-between items-center">
                <span className="text-2xl font-extrabold text-gray-900">
                  {students.length} HS / {totalUsersCount} GV
                </span>
                <span className="text-[10px] text-amber-600 font-bold">100% học bạ số</span>
              </div>
              <p className="text-[11px] text-gray-500">Quy mô học sinh các khối lớp và tỷ lệ phân công sư phạm hoàn tất.</p>
            </div>
          </div>

          <div className="p-4 bg-slate-50 border border-gray-100 rounded-2xl flex items-center justify-between text-xs">
            <div>
              <span className="font-bold text-gray-800">Kết xuất dữ liệu định kỳ cho Sở Giáo dục</span>
              <p className="text-gray-500 mt-1">Tải xuống toàn bộ hồ sơ chất lượng đào tạo, học bạ số và danh sách văn bằng giáo viên.</p>
            </div>
            <button
              onClick={() => alert('Mô phỏng: Đang đóng gói dữ liệu và xuất file PDF báo cáo chung...')}
              className="flex items-center gap-1.5 px-3.5 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-semibold transition cursor-pointer shrink-0"
            >
              Tải báo cáo số
            </button>
          </div>
        </div>
      )}

      {/* 4. SYSTEM CONFIGURATION TAB */}
      {activeTab === 'settings' && (
        <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm space-y-5">
          <div>
            <h3 className="text-sm font-bold text-gray-900 uppercase">Cấu hình Hệ Thống Trường Học</h3>
            <p className="text-xs text-gray-500">Thay đổi tên trường hiển thị ở tiêu đề, dashboard, báo cáo và niên khóa học vụ.</p>
          </div>

          <form onSubmit={handleSaveSettings} className="space-y-4 max-w-md text-xs">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1.5">Tên trường tiểu học hiển thị *</label>
              <input
                type="text"
                value={schoolNameForm}
                onChange={(e) => setSchoolNameForm(e.target.value)}
                placeholder="Ví dụ: Trường Tiểu học Nguyễn Huệ..."
                className="w-full px-3.5 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 text-xs font-semibold text-gray-800"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1.5">Họ và tên Hiệu trưởng *</label>
              <input
                type="text"
                value={principalNameForm}
                onChange={(e) => setPrincipalNameForm(e.target.value)}
                placeholder="Ví dụ: Đặng Đức Tuấn..."
                className="w-full px-3.5 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 text-xs font-semibold text-gray-800"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1.5">Niên khóa học vụ *</label>
              <input
                type="text"
                value={academicYearForm}
                onChange={(e) => setAcademicYearForm(e.target.value)}
                placeholder="Ví dụ: Năm học 2025 - 2026..."
                className="w-full px-3.5 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 text-xs font-semibold text-gray-800"
                required
              />
            </div>

            <div className="pt-4 border-t border-gray-100">
              <button
                type="submit"
                className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold transition cursor-pointer shadow-md shadow-indigo-100"
              >
                Lưu và áp dụng cấu hình
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
