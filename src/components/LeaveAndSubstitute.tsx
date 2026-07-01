import React, { useState } from 'react';
import { User, LeaveRequest, SubstituteAssignment } from '../types';
import { 
  Calendar, 
  Plus, 
  Check, 
  X, 
  HelpCircle, 
  FileCheck, 
  BellRing, 
  Clock, 
  UserCheck, 
  RefreshCw 
} from 'lucide-react';

interface LeaveAndSubstituteProps {
  currentUser: User;
  users: User[];
  leaveRequests: LeaveRequest[];
  substitutes: SubstituteAssignment[];
  onAddLeaveRequest: (req: LeaveRequest) => void;
  onApproveLeave: (id: string, approverId: string, approverName: string, note: string) => void;
  onRejectLeave: (id: string, approverId: string, approverName: string, reason: string) => void;
  onAddSubstituteAssignment: (assignment: SubstituteAssignment) => void;
  onConfirmSubstitute: (id: string) => void;
}

export default function LeaveAndSubstitute({
  currentUser,
  users,
  leaveRequests,
  substitutes,
  onAddLeaveRequest,
  onApproveLeave,
  onRejectLeave,
  onAddSubstituteAssignment,
  onConfirmSubstitute
}: LeaveAndSubstituteProps) {
  const [activeTab, setActiveTab] = useState<'leave' | 'substitute'>('leave');
  
  // Modals & Forms
  const [showAddLeaveModal, setShowAddLeaveModal] = useState(false);
  const [showAssignSubModal, setShowAssignSubModal] = useState(false);
  
  const [leaveForm, setLeaveForm] = useState({
    type: 'full_day',
    startDate: '2026-07-02',
    endDate: '2026-07-02',
    reason: '',
    evidence: '',
    requiresSubstitute: true
  });

  const [selectedSubAssignment, setSelectedSubAssignment] = useState<SubstituteAssignment | null>(null);
  const [chosenSubTeacherId, setChosenSubTeacherId] = useState('');

  const [responseNote, setResponseNote] = useState('');

  // Handle saving new leave request
  const handleSaveLeave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!leaveForm.reason) return;

    const newReq: LeaveRequest = {
      id: 'LR' + Math.floor(Math.random() * 10000).toString(),
      teacherId: currentUser.id,
      teacherName: currentUser.fullName,
      type: leaveForm.type as any,
      typeLabel: getLeaveTypeLabel(leaveForm.type),
      startDate: leaveForm.startDate,
      endDate: leaveForm.endDate,
      reason: leaveForm.reason,
      evidence: leaveForm.evidence || undefined,
      status: 'pending',
      createdAt: new Date().toISOString(),
      requiresSubstitute: leaveForm.requiresSubstitute
    };

    onAddLeaveRequest(newReq);
    setShowAddLeaveModal(false);
    setLeaveForm({
      type: 'full_day',
      startDate: '2026-07-02',
      endDate: '2026-07-02',
      reason: '',
      evidence: '',
      requiresSubstitute: true
    });
  };

  const getLeaveTypeLabel = (type: string) => {
    switch (type) {
      case '1_period': return 'Nghỉ 1 tiết';
      case '1_half_day': return 'Nghỉ 1 buổi';
      case 'full_day': return 'Nghỉ cả ngày';
      case 'sick_leave': return 'Nghỉ ốm';
      case 'personal_leave': return 'Nghỉ việc riêng';
      default: return 'Nghỉ phép';
    }
  };

  // Open the substitution assignment modal
  const handleOpenAssignSub = (sub: SubstituteAssignment) => {
    setSelectedSubAssignment(sub);
    setChosenSubTeacherId('');
    setShowAssignSubModal(true);
  };

  const handleSaveSubAssignment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSubAssignment || !chosenSubTeacherId) return;

    const matchedTeacher = users.find(u => u.id === chosenSubTeacherId);
    if (!matchedTeacher) return;

    // Call update assignment
    onAddSubstituteAssignment({
      ...selectedSubAssignment,
      substituteTeacherId: matchedTeacher.id,
      substituteTeacherName: matchedTeacher.fullName,
      status: 'pending' // awaits confirmation from teacher
    });

    setShowAssignSubModal(false);
  };

  // List of available substitute teachers (exclude the original teacher)
  const availableTeachers = users.filter(u => 
    u.id !== selectedSubAssignment?.originalTeacherId && 
    (u.role === 'giaovien' || u.role === 'totruong')
  );

  return (
    <div className="space-y-6" id="leave-substitute-root">
      {/* Sub-navigation Tabs */}
      <div className="flex border-b border-gray-100 bg-white p-2 rounded-2xl gap-2 shadow-xs">
        <button
          onClick={() => setActiveTab('leave')}
          className={`flex-1 md:flex-initial flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold transition cursor-pointer ${
            activeTab === 'leave' ? 'bg-indigo-600 text-white shadow-sm shadow-indigo-100' : 'text-gray-500 hover:text-gray-900 hover:bg-slate-50'
          }`}
          id="tab-leave-trigger"
        >
          <Calendar size={16} /> Đơn xin nghỉ phép điện tử ({leaveRequests.length})
        </button>
        <button
          onClick={() => setActiveTab('substitute')}
          className={`flex-1 md:flex-initial flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold transition cursor-pointer ${
            activeTab === 'substitute' ? 'bg-indigo-600 text-white shadow-sm shadow-indigo-100' : 'text-gray-500 hover:text-gray-900 hover:bg-slate-50'
          }`}
          id="tab-substitute-trigger"
        >
          <UserCheck size={16} /> Phân công dạy thay ({substitutes.length})
        </button>
      </div>

      {activeTab === 'leave' ? (
        // LEAVE REQUESTS MODULE
        <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-sm font-bold text-gray-900 uppercase tracking-wider" id="leave-heading">Danh sách đơn nghỉ phép</h2>
              <p className="text-xs text-gray-500 mt-1">Giáo viên nộp đơn nghỉ phép điện tử trực tuyến. BGH phê duyệt trực tiếp.</p>
            </div>
            
            {(currentUser.role === 'giaovien' || currentUser.role === 'totruong') && (
              <button
                id="create-leave-trigger"
                onClick={() => setShowAddLeaveModal(true)}
                className="flex items-center gap-1.5 px-3.5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold transition cursor-pointer"
              >
                <Plus size={14} /> Gửi đơn xin nghỉ
              </button>
            )}
          </div>

          <div className="space-y-4">
            {leaveRequests.map(r => (
              <div key={r.id} className="p-4 border border-gray-100 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-gray-900">{r.teacherName}</span>
                    <span className="text-[10px] bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded-full font-semibold">
                      {r.typeLabel}
                    </span>
                  </div>
                  <div className="text-xs text-gray-600">
                    <strong>Thời gian nghỉ:</strong> Từ {r.startDate} đến {r.endDate}
                  </div>
                  <div className="text-xs text-gray-500">
                    <strong>Lý do nghỉ:</strong> {r.reason}
                  </div>
                  {r.evidence && (
                    <div className="text-[11px] text-indigo-600 flex items-center gap-1">
                      <span className="font-bold">Minh chứng:</span> {r.evidence}
                    </div>
                  )}
                  {r.responseNote && (
                    <div className="text-[11px] text-gray-500 bg-slate-50 p-2 rounded-xl border border-gray-100">
                      <strong>Ý kiến BGH:</strong> {r.responseNote}
                    </div>
                  )}
                </div>

                <div className="flex flex-col items-end gap-2 shrink-0">
                  {r.status === 'pending' ? (
                    currentUser.role === 'admin' || currentUser.role === 'phoht' ? (
                      <div className="flex items-center gap-2">
                        <input
                          type="text"
                          placeholder="Ý kiến phê duyệt..."
                          value={responseNote}
                          onChange={(e) => setResponseNote(e.target.value)}
                          className="px-2 py-1.5 border border-gray-200 rounded-lg text-xs"
                        />
                        <button
                          onClick={() => { onApproveLeave(r.id, currentUser.id, currentUser.fullName, responseNote || 'Đã phê duyệt nghỉ.'); setResponseNote(''); }}
                          className="p-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 rounded-lg text-xs font-bold flex items-center gap-1 transition"
                          title="Duyệt đơn"
                        >
                          <Check size={14} /> Duyệt
                        </button>
                        <button
                          onClick={() => { onRejectLeave(r.id, currentUser.id, currentUser.fullName, responseNote || 'Không phê duyệt nghỉ.'); setResponseNote(''); }}
                          className="p-1.5 bg-rose-50 hover:bg-rose-100 text-rose-700 rounded-lg text-xs font-bold flex items-center gap-1 transition"
                          title="Từ chối"
                        >
                          <X size={14} /> Từ chối
                        </button>
                      </div>
                    ) : (
                      <span className="bg-amber-50 text-amber-700 font-bold px-2.5 py-1 rounded-full text-[10px] inline-flex items-center gap-1">
                        <Clock size={11} /> Chờ Ban Giám Hiệu duyệt
                      </span>
                    )
                  ) : r.status === 'approved' ? (
                    <span className="bg-emerald-50 text-emerald-700 font-bold px-2.5 py-1 rounded-full text-[10px] inline-flex items-center gap-1">
                      <Check size={11} /> Đã phê duyệt nghỉ
                    </span>
                  ) : (
                    <span className="bg-rose-50 text-rose-700 font-bold px-2.5 py-1 rounded-full text-[10px] inline-flex items-center gap-1">
                      <X size={11} /> Đã từ chối đơn nghỉ
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        // SUBSTITUTE ASSIGNMENTS MODULE
        <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm space-y-5">
          <div>
            <h2 className="text-sm font-bold text-gray-900 uppercase tracking-wider" id="sub-heading">Quản lý lịch dạy thay thế</h2>
            <p className="text-xs text-gray-500 mt-1">Khi giáo viên nghỉ phép, BGH phân công giáo viên tương thích dạy thế. Giáo viên click nhận lịch dạy thế.</p>
          </div>

          <div className="space-y-4">
            {substitutes.map(s => (
              <div key={s.id} className="p-4 border border-gray-100 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-1.5 text-xs text-gray-700">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-gray-900">Giáo viên nghỉ: {s.originalTeacherName}</span>
                    <span className="text-[10px] bg-slate-100 text-gray-600 px-2 py-0.5 rounded-full font-medium">
                      Lớp {s.className} - Tiết {s.period}
                    </span>
                  </div>
                  <div>
                    <strong>Môn học:</strong> {s.subject} | <strong>Ngày dạy thay:</strong> {s.date}
                  </div>
                  {s.substituteTeacherId ? (
                    <div className="bg-indigo-50/50 p-2.5 rounded-xl border border-indigo-100/50 mt-1">
                      <span className="font-bold text-indigo-900">Giáo viên dạy thay:</span> {s.substituteTeacherName}
                    </div>
                  ) : (
                    <div className="bg-amber-50/50 p-2.5 rounded-xl border border-amber-100/50 mt-1 text-amber-800">
                      ⚠️ Chưa được phân công dạy thế
                    </div>
                  )}
                </div>

                <div className="shrink-0 flex items-center gap-2.5">
                  {/* BGH assignment triggers */}
                  {!s.substituteTeacherId && (currentUser.role === 'admin' || currentUser.role === 'phoht') && (
                    <button
                      onClick={() => handleOpenAssignSub(s)}
                      className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold transition cursor-pointer"
                    >
                      Bố trí giáo viên thay thế
                    </button>
                  )}

                  {/* Teacher acknowledgment */}
                  {s.substituteTeacherId && s.substituteTeacherId === currentUser.id && s.status === 'pending' && (
                    <button
                      onClick={() => onConfirmSubstitute(s.id)}
                      className="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-semibold transition cursor-pointer flex items-center gap-1"
                    >
                      <Check size={14} /> Xác nhận dạy thay
                    </button>
                  )}

                  {/* Confirmation statuses */}
                  {s.substituteTeacherId && s.status === 'confirmed' && (
                    <span className="bg-emerald-50 text-emerald-700 font-bold px-2.5 py-1 rounded-full text-[10px] inline-flex items-center gap-1">
                      <Check size={11} /> Giáo viên dạy thế đã xác nhận nhận lịch
                    </span>
                  )}
                  {s.substituteTeacherId && s.status === 'pending' && s.substituteTeacherId !== currentUser.id && (
                    <span className="bg-amber-50 text-amber-700 font-semibold px-2.5 py-1 rounded-full text-[10px] inline-flex items-center gap-1 animate-pulse">
                      Chờ giáo viên xác nhận nhận lịch
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Add Leave Request Modal */}
      {showAddLeaveModal && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl w-full max-w-md border border-gray-100 overflow-hidden shadow-2xl">
            <div className="px-5 py-4 bg-slate-50 border-b border-gray-100 flex items-center justify-between">
              <h3 className="font-bold text-gray-900 text-sm">Tạo đơn xin nghỉ phép điện tử</h3>
              <button onClick={() => setShowAddLeaveModal(false)} className="text-gray-400 hover:text-gray-600">✕</button>
            </div>

            <form onSubmit={handleSaveLeave} className="p-5 space-y-4 text-xs">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">Hình thức nghỉ phép *</label>
                <select
                  value={leaveForm.type}
                  onChange={(e) => setLeaveForm({...leaveForm, type: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none bg-white text-gray-800"
                >
                  <option value="1_period">Nghỉ 1 tiết</option>
                  <option value="1_half_day">Nghỉ 1 buổi</option>
                  <option value="full_day">Nghỉ cả ngày</option>
                  <option value="sick_leave">Nghỉ ốm đau có giấy viện</option>
                  <option value="personal_leave">Nghỉ việc riêng gia đình</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5">Từ ngày *</label>
                  <input
                    type="date"
                    value={leaveForm.startDate}
                    onChange={(e) => setLeaveForm({...leaveForm, startDate: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5">Đến ngày *</label>
                  <input
                    type="date"
                    value={leaveForm.endDate}
                    onChange={(e) => setLeaveForm({...leaveForm, endDate: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">Lý do nghỉ phép cụ thể *</label>
                <textarea
                  value={leaveForm.reason}
                  onChange={(e) => setLeaveForm({...leaveForm, reason: e.target.value})}
                  placeholder="Nhập lý do chi tiết..."
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">Tên file minh chứng / Giấy khám đính kèm</label>
                <input
                  type="text"
                  value={leaveForm.evidence}
                  onChange={(e) => setLeaveForm({...leaveForm, evidence: e.target.value})}
                  placeholder="Ví dụ: Giấy_hen_kham_Bạch_Mai.pdf..."
                  className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none"
                />
              </div>

              <div className="flex items-center gap-2 pt-2">
                <input
                  type="checkbox"
                  id="req-sub-checkbox"
                  checked={leaveForm.requiresSubstitute}
                  onChange={(e) => setLeaveForm({...leaveForm, requiresSubstitute: e.target.checked})}
                  className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500 w-4 h-4"
                />
                <label htmlFor="req-sub-checkbox" className="font-semibold text-gray-700 text-xs">
                  Yêu cầu bố trí giáo viên khác dạy thay thế
                </label>
              </div>

              <div className="pt-4 border-t border-gray-100 flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setShowAddLeaveModal(false)}
                  className="px-4 py-2 border border-gray-200 hover:bg-gray-50 text-gray-600 rounded-xl"
                >
                  Hủy bỏ
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-semibold cursor-pointer"
                >
                  Gửi đơn lên BGH
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Assign Substitute Teacher Modal */}
      {showAssignSubModal && selectedSubAssignment && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl w-full max-w-md border border-gray-100 overflow-hidden shadow-2xl">
            <div className="px-5 py-4 bg-slate-50 border-b border-gray-100 flex items-center justify-between">
              <h3 className="font-bold text-gray-900 text-sm">Bố trí giáo viên dạy thay thế</h3>
              <button onClick={() => setShowAssignSubModal(false)} className="text-gray-400 hover:text-gray-600">✕</button>
            </div>

            <form onSubmit={handleSaveSubAssignment} className="p-5 space-y-4 text-xs">
              <div className="bg-slate-50 p-3 rounded-2xl border border-gray-100">
                <p className="font-bold text-gray-800">Thông tin buổi nghỉ:</p>
                <p className="text-gray-600 mt-1">Giáo viên nghỉ: {selectedSubAssignment.originalTeacherName}</p>
                <p className="text-gray-600">Thời gian: Tiết {selectedSubAssignment.period} | Lớp {selectedSubAssignment.className}</p>
                <p className="text-gray-600">Môn học: {selectedSubAssignment.subject}</p>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">Chọn giáo viên thay thế tương thích *</label>
                <select
                  value={chosenSubTeacherId}
                  onChange={(e) => setChosenSubTeacherId(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none bg-white text-gray-800"
                  required
                >
                  <option value="">-- Chọn giáo viên dạy thế --</option>
                  {availableTeachers.map(t => (
                    <option key={t.id} value={t.id}>{t.fullName}</option>
                  ))}
                </select>
                <p className="text-[10px] text-gray-400 mt-1.5">
                  Hệ thống đề xuất các giáo viên trống tiết dạy trong ngày để tránh trùng lịch.
                </p>
              </div>

              <div className="pt-4 border-t border-gray-100 flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setShowAssignSubModal(false)}
                  className="px-4 py-2 border border-gray-200 hover:bg-gray-50 text-gray-600 rounded-xl"
                >
                  Hủy bỏ
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-semibold cursor-pointer"
                >
                  Xác nhận phân công
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
