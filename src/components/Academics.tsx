import React, { useState } from 'react';
import { 
  User, 
  TimetableItem, 
  WeeklyPlan, 
  Meeting, 
  ProfessionalFile, 
  Observation, 
  Inspection, 
  Emulation 
} from '../types';
import { 
  Calendar, 
  BookOpen, 
  Clock, 
  ClipboardList, 
  Users, 
  CheckCircle, 
  Plus, 
  Trash2, 
  FileText, 
  Award, 
  FileCheck, 
  ShieldAlert, 
  Eye, 
  ChevronRight,
  Sparkles
} from 'lucide-react';

interface AcademicsProps {
  currentUser: User;
  users: User[];
  timetable: TimetableItem[];
  weeklyPlans: WeeklyPlan[];
  meetings: Meeting[];
  professionalFiles: ProfessionalFile[];
  observations: Observation[];
  inspections: Inspection[];
  emulation: Emulation[];
  onAddWeeklyPlan: (plan: WeeklyPlan) => void;
  onAddMeeting: (meeting: Meeting) => void;
  onUpdateMeeting: (id: string, updatedFields: Partial<Meeting>) => void;
  onAddProfessionalFile: (file: ProfessionalFile) => void;
  onApproveProfessionalFile: (id: string, note: string) => void;
  onAddObservation: (obs: Observation) => void;
  onAddInspection: (ins: Inspection) => void;
  onAddEmulation: (emu: Emulation) => void;
}

type SubTab = 'timetable' | 'weekly_plans' | 'meetings' | 'lesson_plans' | 'observations' | 'inspections' | 'emulation';

export default function Academics({
  currentUser,
  users,
  timetable,
  weeklyPlans,
  meetings,
  professionalFiles,
  observations,
  inspections,
  emulation,
  onAddWeeklyPlan,
  onAddMeeting,
  onUpdateMeeting,
  onAddProfessionalFile,
  onApproveProfessionalFile,
  onAddObservation,
  onAddInspection,
  onAddEmulation
}: AcademicsProps) {
  const [activeSubTab, setActiveSubTab] = useState<SubTab>('timetable');

  // Timetable states
  const [classFilter, setClassFilter] = useState('5A');
  const days = [2, 3, 4, 5, 6];
  const periods = [1, 2, 3, 4, 5]; // Tiết sáng

  // Meetings states
  const [showAddMeeting, setShowAddMeeting] = useState(false);
  const [meetingForm, setMeetingForm] = useState({
    title: '',
    dateTime: '',
    location: '',
    attendees: 'Toàn thể Cán bộ Giáo viên',
    agenda: ''
  });
  const [minutesText, setMinutesText] = useState('');
  const [selectedMeetingMinutes, setSelectedMeetingMinutes] = useState<Meeting | null>(null);

  // Lesson plan states
  const [showAddLessonPlan, setShowAddLessonPlan] = useState(false);
  const [lessonPlanForm, setLessonPlanForm] = useState({
    fileName: '',
    type: 'lesson_plan',
    subject: 'Toán',
    grade: 'Khối 5'
  });

  // Observations states
  const [showAddObs, setShowAddObs] = useState(false);
  const [obsForm, setObsForm] = useState({
    teacherId: '',
    date: '2026-06-30',
    className: '5A',
    subject: 'Toán',
    lessonName: '',
    criteria1: 4.5,
    criteria2: 4.5,
    criteria3: 4.5,
    criteria4: 4.5,
    comments: ''
  });

  // Emulation form
  const [showAddEmu, setShowAddEmu] = useState(false);
  const [emuForm, setEmuForm] = useState({
    teacherId: '',
    points: 10,
    type: 'plus',
    reason: ''
  });

  // Handle saving new meeting
  const handleSaveMeeting = (e: React.FormEvent) => {
    e.preventDefault();
    if (!meetingForm.title || !meetingForm.dateTime) return;

    const newMeeting: Meeting = {
      id: 'M' + Date.now().toString().slice(-4),
      title: meetingForm.title,
      dateTime: meetingForm.dateTime,
      location: meetingForm.location || 'Hội trường lớn',
      attendees: meetingForm.attendees,
      agenda: meetingForm.agenda,
      checkedInUsers: [],
      readUsers: [],
      status: 'scheduled'
    };

    onAddMeeting(newMeeting);
    setShowAddMeeting(false);
  };

  // Handle adding meeting minutes
  const handleSaveMinutes = (meetingId: string) => {
    onUpdateMeeting(meetingId, {
      minutes: minutesText,
      status: 'completed'
    });
    setSelectedMeetingMinutes(null);
    setMinutesText('');
    alert('Đã cập nhật và phát hành biên bản cuộc họp thành công!');
  };

  // Handle saving lesson plan upload
  const handleSaveLessonPlan = (e: React.FormEvent) => {
    e.preventDefault();
    if (!lessonPlanForm.fileName) return;

    const newPlan: ProfessionalFile = {
      id: 'PF' + Date.now().toString().slice(-4),
      teacherId: currentUser.id,
      teacherName: currentUser.fullName,
      fileName: lessonPlanForm.fileName,
      type: lessonPlanForm.type as any,
      typeLabel: lessonPlanForm.type === 'lesson_plan' ? 'Kế hoạch bài dạy (Giáo án)' : 'Kế hoạch giáo dục',
      subject: lessonPlanForm.subject,
      grade: lessonPlanForm.grade,
      uploadedAt: new Date().toISOString().split('T')[0],
      status: 'pending'
    };

    onAddProfessionalFile(newPlan);
    setShowAddLessonPlan(false);
  };

  // Handle saving peer class evaluation (Dự giờ)
  const handleSaveObs = (e: React.FormEvent) => {
    e.preventDefault();
    if (!obsForm.teacherId || !obsForm.lessonName) return;

    const teacher = users.find(u => u.id === obsForm.teacherId);
    if (!teacher) return;

    const total = Number(obsForm.criteria1) + Number(obsForm.criteria2) + Number(obsForm.criteria3) + Number(obsForm.criteria4);
    let rating: 'Tốt' | 'Khá' | 'Trung bình' | 'Yếu' = 'Khá';
    if (total >= 18) rating = 'Tốt';
    else if (total >= 14) rating = 'Khá';
    else if (total >= 10) rating = 'Trung bình';
    else rating = 'Yếu';

    const newObs: Observation = {
      id: 'O' + Date.now().toString().slice(-4),
      observerId: currentUser.id,
      observerName: currentUser.fullName,
      teacherId: teacher.id,
      teacherName: teacher.fullName,
      date: obsForm.date,
      className: obsForm.className,
      subject: obsForm.subject,
      lessonName: obsForm.lessonName,
      criteria1Score: Number(obsForm.criteria1),
      criteria2Score: Number(obsForm.criteria2),
      criteria3Score: Number(obsForm.criteria3),
      criteria4Score: Number(obsForm.criteria4),
      totalScore: total,
      rating,
      comments: obsForm.comments,
      createdAt: new Date().toISOString()
    };

    onAddObservation(newObs);
    setShowAddObs(false);
  };

  // Handle emulation award
  const handleSaveEmu = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emuForm.teacherId || !emuForm.reason) return;

    const teacher = users.find(u => u.id === emuForm.teacherId);
    if (!teacher) return;

    const newEmu: Emulation = {
      id: 'E' + Date.now().toString().slice(-4),
      teacherId: teacher.id,
      teacherName: teacher.fullName,
      points: Number(emuForm.points),
      type: emuForm.type as any,
      reason: emuForm.reason,
      evidenceDate: new Date().toISOString().split('T')[0],
      approvedBy: currentUser.fullName
    };

    onAddEmulation(newEmu);
    setShowAddEmu(false);
  };

  return (
    <div className="space-y-6" id="academics-workspace-root">
      
      {/* Sub-Tabs head */}
      <div className="flex flex-wrap border-b border-gray-100 bg-white p-2 rounded-2xl gap-2 shadow-xs">
        <button
          onClick={() => setActiveSubTab('timetable')}
          className={`px-3 py-2 rounded-xl text-[11px] font-bold transition cursor-pointer ${
            activeSubTab === 'timetable' ? 'bg-indigo-600 text-white' : 'text-gray-500 hover:bg-slate-50'
          }`}
        >
          Lịch dạy & Thời khóa biểu
        </button>
        <button
          onClick={() => setActiveSubTab('weekly_plans')}
          className={`px-3 py-2 rounded-xl text-[11px] font-bold transition cursor-pointer ${
            activeSubTab === 'weekly_plans' ? 'bg-indigo-600 text-white' : 'text-gray-500 hover:bg-slate-50'
          }`}
        >
          Kế hoạch tuần
        </button>
        <button
          onClick={() => setActiveSubTab('meetings')}
          className={`px-3 py-2 rounded-xl text-[11px] font-bold transition cursor-pointer ${
            activeSubTab === 'meetings' ? 'bg-indigo-600 text-white' : 'text-gray-500 hover:bg-slate-50'
          }`}
        >
          Họp hội đồng & Biên bản
        </button>
        <button
          onClick={() => setActiveSubTab('lesson_plans')}
          className={`px-3 py-2 rounded-xl text-[11px] font-bold transition cursor-pointer ${
            activeSubTab === 'lesson_plans' ? 'bg-indigo-600 text-white' : 'text-gray-500 hover:bg-slate-50'
          }`}
        >
          Giáo án số (Hồ sơ tổ)
        </button>
        <button
          onClick={() => setActiveSubTab('observations')}
          className={`px-3 py-2 rounded-xl text-[11px] font-bold transition cursor-pointer ${
            activeSubTab === 'observations' ? 'bg-indigo-600 text-white' : 'text-gray-500 hover:bg-slate-50'
          }`}
        >
          Dự giờ điện tử
        </button>
        <button
          onClick={() => setActiveSubTab('inspections')}
          className={`px-3 py-2 rounded-xl text-[11px] font-bold transition cursor-pointer ${
            activeSubTab === 'inspections' ? 'bg-indigo-600 text-white' : 'text-gray-500 hover:bg-slate-50'
          }`}
        >
          Kiểm tra nội bộ
        </button>
        <button
          onClick={() => setActiveSubTab('emulation')}
          className={`px-3 py-2 rounded-xl text-[11px] font-bold transition cursor-pointer ${
            activeSubTab === 'emulation' ? 'bg-indigo-600 text-white' : 'text-gray-500 hover:bg-slate-50'
          }`}
        >
          Bảng điểm thi đua
        </button>
      </div>

      {/* TIMETABLE TAB */}
      {activeSubTab === 'timetable' && (
        <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-gray-900 uppercase">Thời khóa biểu lớp học</h3>
              <p className="text-xs text-gray-500">Tra cứu khung chương trình giảng dạy tiểu học theo từng lớp.</p>
            </div>
            <select
              value={classFilter}
              onChange={(e) => setClassFilter(e.target.value)}
              className="px-3 py-2 border border-gray-200 rounded-xl text-xs bg-white text-gray-700 font-semibold"
            >
              <option value="5A">Khối Lớp 5A</option>
              <option value="4A">Khối Lớp 4A</option>
              <option value="1A">Khối Lớp 1A</option>
            </select>
          </div>

          <div className="grid grid-cols-6 gap-3">
            <div className="bg-slate-50 p-2 text-center font-bold text-gray-500 border border-gray-100 rounded-xl text-xs">Tiết</div>
            {days.map(d => (
              <div key={d} className="bg-slate-50 p-2 text-center font-bold text-gray-700 border border-gray-100 rounded-xl text-xs">Thứ {d}</div>
            ))}

            {periods.map(p => (
              <React.Fragment key={p}>
                <div className="bg-slate-50 p-3 text-center font-bold text-gray-500 border border-gray-100 rounded-xl text-xs flex items-center justify-center">
                  Tiết {p}
                </div>
                {days.map(d => {
                  const match = timetable.find(item => item.className === classFilter && item.dayOfWeek === d && item.period === p);
                  return (
                    <div key={`${d}-${p}`} className="p-3 border border-gray-100 hover:border-indigo-100 hover:bg-indigo-50/20 rounded-xl text-center transition flex flex-col justify-center min-h-[70px]">
                      {match ? (
                        <>
                          <span className="font-bold text-gray-900 text-xs block">{match.subject}</span>
                          <span className="text-[10px] text-gray-400 block mt-1">{match.teacherName}</span>
                        </>
                      ) : (
                        <span className="text-gray-300 text-[10px] italic">Trống</span>
                      )}
                    </div>
                  );
                })}
              </React.Fragment>
            ))}
          </div>
        </div>
      )}

      {/* WEEKLY PLANS TAB */}
      {activeSubTab === 'weekly_plans' && (
        <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-gray-900 uppercase">Kế hoạch công tác tuần tiểu học</h3>
              <p className="text-xs text-gray-500">Kế hoạch tuần chung từ Ban Giám Hiệu gửi tới toàn bộ thầy cô giáo.</p>
            </div>
          </div>

          {weeklyPlans.map(p => (
            <div key={p.id} className="p-5 border border-indigo-100 bg-indigo-50/10 rounded-2xl space-y-3">
              <div className="flex items-center justify-between border-b border-indigo-50 pb-3">
                <span className="bg-indigo-600 text-white font-bold text-xs px-3 py-1 rounded-full">
                  Kế hoạch Tuần {p.weekNumber}
                </span>
                <span className="text-xs text-gray-500 font-medium">
                  Thời gian: {p.startDate} đến {p.endDate}
                </span>
              </div>
              <div className="text-xs text-gray-700 whitespace-pre-wrap leading-relaxed">
                {p.content}
              </div>
              <div className="text-right text-[10px] text-gray-400">
                Người duyệt ký: <strong>{p.senderName}</strong> | Xuất bản ngày {new Date(p.createdAt).toLocaleDateString('vi-VN')}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* MEETINGS TAB */}
      {activeSubTab === 'meetings' && (
        <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-gray-900 uppercase">Lịch họp & Ghi nhận Biên bản</h3>
              <p className="text-xs text-gray-500">Lên lịch họp hội đồng, ghi biên bản cuộc họp trực tuyến.</p>
            </div>
            {currentUser.role === 'admin' && (
              <button
                onClick={() => setShowAddMeeting(true)}
                className="flex items-center gap-1 px-3 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold transition cursor-pointer"
              >
                <Plus size={14} /> Tạo cuộc họp mới
              </button>
            )}
          </div>

          <div className="space-y-4">
            {meetings.map(m => (
              <div key={m.id} className="p-4 border border-gray-100 rounded-2xl space-y-3">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                  <div>
                    <h4 className="text-xs font-bold text-gray-900">{m.title}</h4>
                    <p className="text-xs text-gray-500 mt-1">Địa điểm: {m.location} | Đối tượng: {m.attendees}</p>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] bg-slate-100 text-gray-600 px-2.5 py-1 rounded-full font-bold">
                      {new Date(m.dateTime).toLocaleString('vi-VN')}
                    </span>
                  </div>
                </div>

                {/* Roll call lists */}
                <div className="text-xs text-gray-500 border-t border-gray-50 pt-2.5 flex flex-wrap gap-4">
                  <div>
                    <strong>Đã đọc thông báo họp:</strong> {m.readUsers.length} người
                  </div>
                  <div>
                    <strong>Đã điểm danh họp:</strong> {m.checkedInUsers.length} người
                  </div>
                </div>

                {/* Display or write minutes */}
                {m.minutes ? (
                  <div className="bg-slate-50 p-3 rounded-xl border border-gray-100 text-xs text-gray-600">
                    <span className="font-bold text-gray-800 block mb-1">📝 Biên bản cuộc họp đã phát hành:</span>
                    <p className="whitespace-pre-wrap">{m.minutes}</p>
                  </div>
                ) : (
                  currentUser.role === 'admin' && (
                    <div className="pt-2 border-t border-gray-50">
                      <button
                        onClick={() => setSelectedMeetingMinutes(m)}
                        className="px-3.5 py-1.5 bg-gray-100 hover:bg-indigo-50 text-indigo-700 rounded-xl text-[11px] font-bold transition flex items-center gap-1 cursor-pointer"
                      >
                        Viết biên bản cuộc họp
                      </button>
                    </div>
                  )
                )}
              </div>
            ))}
          </div>

          {/* Add meeting minutes drawer modal */}
          {selectedMeetingMinutes && (
            <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4 z-50">
              <div className="bg-white rounded-3xl w-full max-w-md border border-gray-100 overflow-hidden shadow-2xl">
                <div className="px-5 py-4 bg-slate-50 border-b border-gray-100 flex items-center justify-between">
                  <h3 className="font-bold text-gray-900 text-sm">Ghi biên bản cuộc họp</h3>
                  <button onClick={() => setSelectedMeetingMinutes(null)} className="text-gray-400 hover:text-gray-600">✕</button>
                </div>
                <div className="p-5 space-y-4 text-xs">
                  <p className="font-bold text-gray-800">Cuộc họp: {selectedMeetingMinutes.title}</p>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">Nội dung chi tiết biên bản cuộc họp *</label>
                    <textarea
                      value={minutesText}
                      onChange={(e) => setMinutesText(e.target.value)}
                      placeholder="Nhập nội dung tóm tắt quyết nghị, kết quả cuộc họp..."
                      rows={5}
                      className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none"
                    />
                  </div>
                  <div className="flex items-center justify-end gap-2.5">
                    <button
                      onClick={() => setSelectedMeetingMinutes(null)}
                      className="px-4 py-2 border border-gray-200 hover:bg-gray-50 text-gray-600 rounded-xl"
                    >
                      Hủy bỏ
                    </button>
                    <button
                      onClick={() => handleSaveMinutes(selectedMeetingMinutes.id)}
                      className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-semibold cursor-pointer"
                    >
                      Phát hành biên bản
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Add meeting modal */}
          {showAddMeeting && (
            <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4 z-50">
              <div className="bg-white rounded-3xl w-full max-w-md border border-gray-100 overflow-hidden shadow-2xl">
                <div className="px-5 py-4 bg-slate-50 border-b border-gray-100 flex items-center justify-between">
                  <h3 className="font-bold text-gray-900 text-sm">Lên lịch họp mới</h3>
                  <button onClick={() => setShowAddMeeting(false)} className="text-gray-400 hover:text-gray-600">✕</button>
                </div>
                <form onSubmit={handleSaveMeeting} className="p-5 space-y-4 text-xs">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">Tiêu đề cuộc họp *</label>
                    <input
                      type="text"
                      value={meetingForm.title}
                      onChange={(e) => setMeetingForm({...meetingForm, title: e.target.value})}
                      placeholder="Ví dụ: Họp hội đồng triển khai công tác hè..."
                      className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none"
                      required
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1.5">Thời gian họp *</label>
                      <input
                        type="datetime-local"
                        value={meetingForm.dateTime}
                        onChange={(e) => setMeetingForm({...meetingForm, dateTime: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1.5">Địa điểm *</label>
                      <input
                        type="text"
                        value={meetingForm.location}
                        onChange={(e) => setMeetingForm({...meetingForm, location: e.target.value})}
                        placeholder="Hội trường, phòng máy..."
                        className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none"
                        required
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">Thành phần tham dự</label>
                    <input
                      type="text"
                      value={meetingForm.attendees}
                      onChange={(e) => setMeetingForm({...meetingForm, attendees: e.target.value})}
                      placeholder="Toàn trường, giáo viên khối 5..."
                      className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">Chương trình nghị sự dự kiến</label>
                    <textarea
                      value={meetingForm.agenda}
                      onChange={(e) => setMeetingForm({...meetingForm, agenda: e.target.value})}
                      placeholder="Nội dung chính thảo luận..."
                      rows={2}
                      className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none"
                    />
                  </div>
                  <div className="flex items-center justify-end gap-2.5">
                    <button
                      type="button"
                      onClick={() => setShowAddMeeting(false)}
                      className="px-4 py-2 border border-gray-200 hover:bg-gray-50 text-gray-600 rounded-xl"
                    >
                      Hủy
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-semibold cursor-pointer"
                    >
                      Tạo lịch họp
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </div>
      )}

      {/* LESSON PLANS TAB */}
      {activeSubTab === 'lesson_plans' && (
        <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-gray-900 uppercase">Hồ sơ chuyên môn & Phê duyệt Giáo án số</h3>
              <p className="text-xs text-gray-500">Nộp giáo án điện tử cuối tuần. Tổ trưởng và BGH trực tiếp ký duyệt số.</p>
            </div>
            <button
              onClick={() => setShowAddLessonPlan(true)}
              className="flex items-center gap-1 px-3 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold transition cursor-pointer"
            >
              <Plus size={14} /> Nộp giáo án số
            </button>
          </div>

          <div className="space-y-3">
            {professionalFiles.map(f => (
              <div key={f.id} className="p-4 border border-gray-100 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h4 className="text-xs font-bold text-gray-900 flex items-center gap-2">
                    {f.fileName}
                    <span className="text-[9px] bg-slate-100 text-gray-600 px-2 py-0.5 rounded-full font-medium">
                      {f.typeLabel}
                    </span>
                  </h4>
                  <p className="text-xs text-gray-500 mt-1">Giáo viên: {f.teacherName} | Bộ môn: {f.subject} ({f.grade}) | Ngày nộp: {f.uploadedAt}</p>
                </div>

                <div className="shrink-0">
                  {f.status === 'pending' ? (
                    currentUser.role === 'admin' || currentUser.role === 'phoht' || currentUser.role === 'totruong' ? (
                      <button
                        onClick={() => onApproveProfessionalFile(f.id, 'Giáo án soạn tốt, đúng khung chương trình.')}
                        className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-semibold transition cursor-pointer"
                      >
                        Ký duyệt giáo án số
                      </button>
                    ) : (
                      <span className="text-[10px] text-amber-600 bg-amber-50 font-bold px-2 py-1 rounded">Chờ duyệt số</span>
                    )
                  ) : (
                    <span className="text-[10px] text-emerald-600 bg-emerald-50 font-bold px-2 py-1 rounded flex items-center gap-1">
                      <CheckCircle size={12} /> Đã được ký duyệt
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>

          {showAddLessonPlan && (
            <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4 z-50">
              <div className="bg-white rounded-3xl w-full max-w-md border border-gray-100 overflow-hidden shadow-2xl">
                <div className="px-5 py-4 bg-slate-50 border-b border-gray-100 flex items-center justify-between">
                  <h3 className="font-bold text-gray-900 text-sm">Nộp hồ sơ giáo án số hóa</h3>
                  <button onClick={() => setShowAddLessonPlan(false)} className="text-gray-400 hover:text-gray-600">✕</button>
                </div>
                <form onSubmit={handleSaveLessonPlan} className="p-5 space-y-4 text-xs">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">Tên tệp tin giáo án đính kèm *</label>
                    <input
                      type="text"
                      value={lessonPlanForm.fileName}
                      onChange={(e) => setLessonPlanForm({...lessonPlanForm, fileName: e.target.value})}
                      placeholder="Ví dụ: GiaoAn_Tuan40_Toan5_KieuTrinh.pdf..."
                      className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none"
                      required
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1.5">Loại hồ sơ</label>
                      <select
                        value={lessonPlanForm.type}
                        onChange={(e) => setLessonPlanForm({...lessonPlanForm, type: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none bg-white text-gray-800"
                      >
                        <option value="lesson_plan">Kế hoạch bài dạy (Giáo án)</option>
                        <option value="curriculum">Kế hoạch giáo dục tổ</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1.5">Môn học</label>
                      <input
                        type="text"
                        value={lessonPlanForm.subject}
                        onChange={(e) => setLessonPlanForm({...lessonPlanForm, subject: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none"
                      />
                    </div>
                  </div>
                  <div className="flex items-center justify-end gap-2.5">
                    <button
                      type="button"
                      onClick={() => setShowAddLessonPlan(false)}
                      className="px-4 py-2 border border-gray-200 hover:bg-gray-50 text-gray-600 rounded-xl"
                    >
                      Hủy
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-semibold cursor-pointer"
                    >
                      Nộp giáo án
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </div>
      )}

      {/* OBSERVATIONS TAB */}
      {activeSubTab === 'observations' && (
        <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-gray-900 uppercase">Phiếu dự giờ điện tử & Đánh giá</h3>
              <p className="text-xs text-gray-500">Ghi nhận đánh giá chuyên môn đồng nghiệp theo các tiêu chí chuẩn sư phạm.</p>
            </div>
            {currentUser.role !== 'giaovien' && (
              <button
                onClick={() => setShowAddObs(true)}
                className="flex items-center gap-1 px-3 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold transition cursor-pointer"
              >
                <Plus size={14} /> Tạo phiếu dự giờ
              </button>
            )}
          </div>

          <div className="space-y-4">
            {observations.map(o => (
              <div key={o.id} className="p-4 border border-gray-100 rounded-2xl space-y-3">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                  <div>
                    <h4 className="text-xs font-bold text-gray-900">Tiết dạy: {o.lessonName} (Môn: {o.subject} - Lớp {o.className})</h4>
                    <p className="text-xs text-gray-500 mt-1">Giáo viên dạy: {o.teacherName} | Người dự: {o.observerName} | Ngày dự: {o.date}</p>
                  </div>
                  <div className="text-right flex items-center gap-2">
                    <span className="text-xs font-bold bg-indigo-50 text-indigo-700 px-3 py-1 rounded-full">
                      Tổng: {o.totalScore}/20đ
                    </span>
                    <span className="text-xs font-bold bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full">
                      Xếp loại: {o.rating}
                    </span>
                  </div>
                </div>

                <div className="bg-slate-50 p-3 rounded-xl border border-gray-100 text-xs text-gray-600">
                  <strong>Nhận xét, góp ý chi tiết:</strong>
                  <p className="mt-1 italic">"{o.comments}"</p>
                </div>
              </div>
            ))}
          </div>

          {showAddObs && (
            <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4 z-50">
              <div className="bg-white rounded-3xl w-full max-w-md border border-gray-100 overflow-hidden shadow-2xl">
                <div className="px-5 py-4 bg-slate-50 border-b border-gray-100 flex items-center justify-between">
                  <h3 className="font-bold text-gray-900 text-sm">Tạo phiếu dự giờ mới</h3>
                  <button onClick={() => setShowAddObs(false)} className="text-gray-400 hover:text-gray-600">✕</button>
                </div>
                <form onSubmit={handleSaveObs} className="p-5 space-y-4 text-xs">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">Chọn giáo viên được dự giờ *</label>
                    <select
                      value={obsForm.teacherId}
                      onChange={(e) => setObsForm({...obsForm, teacherId: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none bg-white text-gray-800"
                      required
                    >
                      <option value="">-- Chọn giáo viên --</option>
                      {users.filter(u => u.role === 'giaovien').map(t => (
                        <option key={t.id} value={t.id}>{t.fullName}</option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1.5">Tiết dạy môn học *</label>
                      <input
                        type="text"
                        value={obsForm.subject}
                        onChange={(e) => setObsForm({...obsForm, subject: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1.5">Lớp học *</label>
                      <input
                        type="text"
                        value={obsForm.className}
                        onChange={(e) => setObsForm({...obsForm, className: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">Tên bài giảng cụ thể *</label>
                    <input
                      type="text"
                      value={obsForm.lessonName}
                      onChange={(e) => setObsForm({...obsForm, lessonName: e.target.value})}
                      placeholder="Ví dụ: Ôn tập về biểu đồ quạt tròn..."
                      className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none"
                      required
                    />
                  </div>

                  <div className="bg-slate-50 p-3 rounded-2xl space-y-2 border border-gray-100">
                    <p className="font-bold text-gray-800 mb-1 text-[11px]">Chấm điểm theo tiêu chí (tối đa 5đ/tiêu chí):</p>
                    <div className="flex items-center justify-between">
                      <span>1. Đồ dùng dạy học:</span>
                      <input type="number" min="1" max="5" step="0.1" value={obsForm.criteria1} onChange={e => setObsForm({...obsForm, criteria1: Number(e.target.value)})} className="w-16 px-1 py-0.5 border text-center rounded" />
                    </div>
                    <div className="flex items-center justify-between">
                      <span>2. Phương pháp tổ chức:</span>
                      <input type="number" min="1" max="5" step="0.1" value={obsForm.criteria2} onChange={e => setObsForm({...obsForm, criteria2: Number(e.target.value)})} className="w-16 px-1 py-0.5 border text-center rounded" />
                    </div>
                    <div className="flex items-center justify-between">
                      <span>3. Sự say mê của HS:</span>
                      <input type="number" min="1" max="5" step="0.1" value={obsForm.criteria3} onChange={e => setObsForm({...obsForm, criteria3: Number(e.target.value)})} className="w-16 px-1 py-0.5 border text-center rounded" />
                    </div>
                    <div className="flex items-center justify-between">
                      <span>4. Hiệu quả bài học:</span>
                      <input type="number" min="1" max="5" step="0.1" value={obsForm.criteria4} onChange={e => setObsForm({...obsForm, criteria4: Number(e.target.value)})} className="w-16 px-1 py-0.5 border text-center rounded" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">Ý kiến nhận xét & góp ý chuyên môn</label>
                    <textarea
                      value={obsForm.comments}
                      onChange={(e) => setObsForm({...obsForm, comments: e.target.value})}
                      rows={2}
                      className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none"
                    />
                  </div>

                  <div className="flex items-center justify-end gap-2.5">
                    <button type="button" onClick={() => setShowAddObs(false)} className="px-4 py-2 border border-gray-200 hover:bg-gray-50 text-gray-600 rounded-xl">Hủy</button>
                    <button type="submit" className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-semibold cursor-pointer">Lưu phiếu</button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </div>
      )}

      {/* INSPECTIONS TAB */}
      {activeSubTab === 'inspections' && (
        <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-gray-900 uppercase">Kế hoạch kiểm tra nội bộ nhà trường</h3>
              <p className="text-xs text-gray-500">Lập kế hoạch thanh tra giáo viên định kỳ và đột xuất đảm bảo chất lượng giáo dục.</p>
            </div>
          </div>

          <div className="space-y-4">
            {inspections.map(i => (
              <div key={i.id} className="p-4 border border-gray-100 rounded-2xl space-y-2 text-xs">
                <div className="flex items-center justify-between border-b border-gray-50 pb-2">
                  <span className="font-bold text-gray-900">Đối tượng kiểm tra: {i.inspectedTeacherName}</span>
                  <span className="bg-emerald-50 text-emerald-700 font-bold px-2 py-0.5 rounded text-[10px]">
                    {i.status === 'completed' ? 'Đã hoàn thành kiểm tra' : 'Đang lên lịch'}
                  </span>
                </div>
                <p className="text-gray-600"><strong>Nội dung thanh tra:</strong> {i.content}</p>
                <p className="text-gray-600"><strong>Đánh giá kết quả:</strong> {i.evaluation}</p>
                {i.rectificationPlan && (
                  <p className="text-amber-700 font-medium bg-amber-50 p-2 rounded-xl border border-amber-100">
                    <strong>Kế hoạch khắc phục sau kiểm tra:</strong> {i.rectificationPlan}
                  </p>
                )}
                <div className="text-right text-[10px] text-gray-400 mt-1">
                  Người kiểm tra: <strong>{i.inspectorName}</strong> | Ngày kiểm tra: {i.date}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* EMULATION TAB */}
      {activeSubTab === 'emulation' && (
        <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-gray-900 uppercase">Hệ thống Thi đua, khen thưởng số</h3>
              <p className="text-xs text-gray-500">Theo dõi điểm thi đua tích lũy của cán bộ giáo viên theo tuần/tháng.</p>
            </div>
            {currentUser.role === 'admin' && (
              <button
                onClick={() => setShowAddEmu(true)}
                className="flex items-center gap-1 px-3 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold transition cursor-pointer"
              >
                <Plus size={14} /> Ghi nhận thi đua
              </button>
            )}
          </div>

          <div className="space-y-3">
            {emulation.map(e => (
              <div key={e.id} className="p-3 border border-gray-100 rounded-xl flex items-center justify-between text-xs gap-3">
                <div className="space-y-1">
                  <span className="font-bold text-gray-800 block">{e.teacherName}</span>
                  <span className="text-gray-500 text-[11px] block">{e.reason}</span>
                  <span className="text-[10px] text-gray-400 block">Duyệt bởi: {e.approvedBy} | Ngày ghi nhận: {e.evidenceDate}</span>
                </div>

                <div className="shrink-0 font-extrabold text-sm">
                  {e.type === 'plus' ? (
                    <span className="text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full">
                      +{e.points} điểm
                    </span>
                  ) : (
                    <span className="text-rose-600 bg-rose-50 px-2.5 py-1 rounded-full">
                      {e.points} điểm
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>

          {showAddEmu && (
            <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4 z-50">
              <div className="bg-white rounded-3xl w-full max-w-md border border-gray-100 overflow-hidden shadow-2xl">
                <div className="px-5 py-4 bg-slate-50 border-b border-gray-100 flex items-center justify-between">
                  <h3 className="font-bold text-gray-900 text-sm">Ghi nhận thi đua khen thưởng</h3>
                  <button onClick={() => setShowAddEmu(false)} className="text-gray-400 hover:text-gray-600">✕</button>
                </div>
                <form onSubmit={handleSaveEmu} className="p-5 space-y-4 text-xs">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">Chọn giáo viên thụ hưởng *</label>
                    <select
                      value={emuForm.teacherId}
                      onChange={(e) => setEmuForm({...emuForm, teacherId: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none bg-white text-gray-800"
                      required
                    >
                      <option value="">-- Chọn giáo viên --</option>
                      {users.filter(u => u.role === 'giaovien').map(t => (
                        <option key={t.id} value={t.id}>{t.fullName}</option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1.5">Loại hình</label>
                      <select
                        value={emuForm.type}
                        onChange={(e) => setEmuForm({...emuForm, type: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none bg-white text-gray-800"
                      >
                        <option value="plus">Cộng điểm thành tích (+)</option>
                        <option value="minus">Trừ điểm vi phạm (-)</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1.5">Số điểm *</label>
                      <input
                        type="number"
                        min="1"
                        max="20"
                        value={emuForm.points}
                        onChange={(e) => setEmuForm({...emuForm, points: Number(e.target.value)})}
                        className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">Lý do ghi nhận cụ thể *</label>
                    <textarea
                      value={emuForm.reason}
                      onChange={(e) => setEmuForm({...emuForm, reason: e.target.value})}
                      placeholder="Mô tả thành tích sư phạm hoặc lý do trừ điểm..."
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none"
                      required
                    />
                  </div>

                  <div className="flex items-center justify-end gap-2.5">
                    <button type="button" onClick={() => setShowAddEmu(false)} className="px-4 py-2 border border-gray-200 hover:bg-gray-50 text-gray-600 rounded-xl">Hủy</button>
                    <button type="submit" className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-semibold cursor-pointer">Lưu thi đua</button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </div>
      )}

    </div>
  );
}
