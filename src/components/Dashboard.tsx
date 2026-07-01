import React from 'react';
import { 
  User, 
  TeacherProfile,
  LeaveRequest, 
  SubstituteAssignment, 
  Document, 
  Task, 
  Meeting, 
  Notification, 
  Asset,
  Student,
  SchoolSettings
} from '../types';
import { 
  Users, 
  FileText, 
  Clock, 
  Calendar, 
  CheckSquare, 
  BellRing, 
  AlertTriangle,
  Award,
  BookOpen,
  ArrowRight,
  TrendingUp,
  MapPin,
  CalendarCheck2
} from 'lucide-react';

interface DashboardProps {
  currentUser: User;
  settings: SchoolSettings;
  users: User[];
  teachers: TeacherProfile[];
  leaveRequests: LeaveRequest[];
  substitutes: SubstituteAssignment[];
  documents: Document[];
  tasks: Task[];
  meetings: Meeting[];
  notifications: Notification[];
  assets: Asset[];
  students: Student[];
  onNavigate: (module: string) => void;
}

export default function Dashboard({
  currentUser,
  settings,
  users,
  teachers,
  leaveRequests,
  substitutes,
  documents,
  tasks,
  meetings,
  notifications,
  assets,
  students,
  onNavigate
}: DashboardProps) {

  // Computed Stats
  const activeTeachersCount = teachers.length;
  const leavesToday = leaveRequests.filter(r => {
    const todayStr = "2026-06-30"; // simulated today as in local time metadata
    return r.status === 'approved' && todayStr >= r.startDate && todayStr <= r.endDate;
  });
  const presentTeachersToday = activeTeachersCount - leavesToday.length;

  const pendingLeavesCount = leaveRequests.filter(r => r.status === 'pending').length;
  const pendingSubstitutesCount = substitutes.filter(s => s.status === 'pending').length;
  const unprocessedDocsCount = documents.filter(d => d.status === 'pending' || d.status === 'processing').length;
  const overdueTasksCount = tasks.filter(t => t.status === 'overdue' || (t.status === 'processing' && t.deadline < "2026-06-30")).length;
  const todayMeetings = meetings.filter(m => m.dateTime.startsWith("2026-07-02")); // Upcoming July 2nd meetings
  
  // Recent notifications for the current user
  const recentNotifications = notifications
    .filter(n => n.receiverId === currentUser.id || n.receiverRole === currentUser.role || n.receiverRole === 'all')
    .slice(0, 4);

  // Status breakdown for tasks
  const completedTasks = tasks.filter(t => t.status === 'completed').length;
  const processingTasks = tasks.filter(t => t.status === 'processing').length;
  const notStartedTasks = tasks.filter(t => t.status === 'not_started').length;
  const totalTasks = tasks.length || 1;
  const taskCompletionRate = Math.round((completedTasks / totalTasks) * 100);

  // Asset breakdown
  const goodAssets = assets.filter(a => a.status === 'good').length;
  const damagedAssets = assets.filter(a => a.status === 'damaged').length;
  const maintenanceAssets = assets.filter(a => a.status === 'maintenance').length;

  return (
    <div className="space-y-6" id="dashboard-root">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-indigo-600 to-indigo-800 rounded-2xl p-6 text-white shadow-md relative overflow-hidden" id="dashboard-welcome">
        <div className="absolute right-0 top-0 bottom-0 w-1/3 opacity-10 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white via-indigo-400 to-indigo-900 pointer-events-none"></div>
        <div className="relative z-10">
          <span className="bg-white/10 text-white font-medium text-xs px-3 py-1 rounded-full border border-white/20">
            {settings.academicYear}
          </span>
          <h1 className="text-2xl font-bold mt-3" id="welcome-message">
            Kính chào {currentUser.fullName}!
          </h1>
          <p className="text-sm text-indigo-100 mt-1 max-w-xl">
            Chào mừng thầy/cô đến với hệ thống điều hành số của <strong>{settings.schoolName}</strong>. Chúc thầy/cô một ngày làm việc hiệu quả và nhiều niềm vui!
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <button
              onClick={() => onNavigate('reports')}
              className="bg-white/15 hover:bg-white/25 active:bg-white/35 border border-white/20 text-white font-extrabold text-xs px-4 py-2 rounded-xl transition flex items-center gap-1.5 cursor-pointer shadow-xs"
            >
              <TrendingUp size={14} className="text-emerald-400" /> Phân tích Thống kê & Báo cáo Cán bộ
            </button>
          </div>
        </div>
      </div>

      {/* Primary Key metrics Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4" id="dashboard-metrics">
        {/* Metric 1 */}
        <div 
          onClick={() => onNavigate('teachers')}
          title="Nhấn để xem danh sách và hồ sơ cán bộ giáo viên"
          className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between cursor-pointer hover:shadow-md hover:border-indigo-100 transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] group"
        >
          <div>
            <span className="text-xs text-gray-500 font-semibold block group-hover:text-indigo-600 transition-colors">Tổng số CBGVNV</span>
            <span className="text-2xl font-extrabold text-gray-900 block mt-1">{activeTeachersCount}</span>
            <span className="text-[10px] text-emerald-600 font-medium mt-1 inline-flex items-center gap-1">
              <TrendingUp size={10} /> Nhân sự nhà trường
            </span>
          </div>
          <div className="p-3 bg-emerald-50 rounded-xl text-emerald-600 group-hover:bg-emerald-100 transition-all">
            <Users size={22} />
          </div>
        </div>

        {/* Metric 2 */}
        <div 
          onClick={() => onNavigate('leave')}
          title="Nhấn để phê duyệt đơn xin nghỉ phép và dạy thay"
          className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between cursor-pointer hover:shadow-md hover:border-indigo-100 transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] group"
        >
          <div>
            <span className="text-xs text-gray-500 font-semibold block group-hover:text-indigo-600 transition-colors">Đơn Nghỉ Chờ Duyệt</span>
            <span className="text-2xl font-extrabold text-gray-900 block mt-1">{pendingLeavesCount}</span>
            {pendingLeavesCount > 0 ? (
              <span className="text-[10px] text-amber-600 font-semibold mt-1 inline-flex items-center gap-1 animate-pulse">
                Cần phê duyệt gấp
              </span>
            ) : (
              <span className="text-[10px] text-gray-400 font-medium mt-1">Đã xử lý xong</span>
            )}
          </div>
          <div className="p-3 bg-amber-50 rounded-xl text-amber-600 group-hover:bg-amber-100 transition-all">
            <Clock size={22} />
          </div>
        </div>

        {/* Metric 3 */}
        <div 
          onClick={() => onNavigate('adminwork')}
          title="Nhấn để xem và xử lý công văn, văn bản đến/đi"
          className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between cursor-pointer hover:shadow-md hover:border-indigo-100 transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] group"
        >
          <div>
            <span className="text-xs text-gray-500 font-semibold block group-hover:text-indigo-600 transition-colors">Công Văn Chưa Xử Lý</span>
            <span className="text-2xl font-extrabold text-gray-900 block mt-1">{unprocessedDocsCount}</span>
            <span className="text-[10px] text-indigo-600 font-medium mt-1">Đang tiến hành</span>
          </div>
          <div className="p-3 bg-indigo-50 rounded-xl text-indigo-600 group-hover:bg-indigo-100 transition-all">
            <FileText size={22} />
          </div>
        </div>

        {/* Metric 4 */}
        <div 
          onClick={() => onNavigate('adminwork')}
          title="Nhấn để xem danh sách nhiệm vụ được giao"
          className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between cursor-pointer hover:shadow-md hover:border-indigo-100 transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] group"
        >
          <div>
            <span className="text-xs text-gray-500 font-semibold block group-hover:text-rose-600 transition-colors">Nhiệm Vụ Quá Hạn</span>
            <span className="text-2xl font-extrabold text-rose-600 block mt-1">{overdueTasksCount}</span>
            {overdueTasksCount > 0 ? (
              <span className="text-[10px] text-rose-500 font-medium mt-1 flex items-center gap-0.5">
                <AlertTriangle size={10} /> Trễ hạn hoàn thành
              </span>
            ) : (
              <span className="text-[10px] text-emerald-600 font-medium mt-1">Hoàn thành đúng hạn</span>
            )}
          </div>
          <div className="p-3 bg-rose-50 rounded-xl text-rose-600 group-hover:bg-rose-100 transition-all">
            <CheckSquare size={22} />
          </div>
        </div>
      </div>

      {/* Main Grid Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6" id="dashboard-grid-content">
        
        {/* Left Column: Notifications & Meetings (2/3 width on large) */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Notifications Box */}
          <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider flex items-center gap-2">
                <BellRing size={16} className="text-indigo-600 animate-bounce" /> Thông báo mới nhất
              </h3>
              <button 
                onClick={() => onNavigate('dashboard')} 
                className="text-xs font-semibold text-indigo-600 hover:text-indigo-700 flex items-center gap-1"
              >
                Tất cả <ArrowRight size={14} />
              </button>
            </div>
            
            <div className="space-y-3">
              {recentNotifications.length > 0 ? (
                recentNotifications.map(n => (
                  <div key={n.id} className="p-3.5 bg-slate-50 hover:bg-slate-100/70 rounded-xl transition flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-indigo-600 mt-2 shrink-0"></div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-gray-800 truncate block pr-2">{n.title}</span>
                        <span className="text-[10px] text-gray-400 shrink-0">{new Date(n.createdAt).toLocaleDateString('vi-VN')}</span>
                      </div>
                      <p className="text-xs text-gray-500 mt-1 line-clamp-2">{n.content}</p>
                      <span className="text-[9px] font-semibold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full mt-1.5 inline-block">
                        Người gửi: {n.senderName}
                      </span>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-6 text-gray-400 text-xs">
                  Không có thông báo mới nào dành cho bạn.
                </div>
              )}
            </div>
          </div>

          {/* Today's Meetings */}
          <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
            <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider flex items-center gap-2 mb-4">
              <CalendarCheck2 size={16} className="text-teal-600" /> Cuộc họp & Lịch học quan trọng sắp tới
            </h3>
            
            <div className="space-y-3">
              {meetings.slice(0, 3).map(m => (
                <div key={m.id} className="p-4 border border-gray-100 rounded-xl hover:border-indigo-100 transition grid grid-cols-1 md:grid-cols-3 gap-3 items-center">
                  <div className="md:col-span-2 space-y-1.5">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-teal-600 bg-teal-50 px-2.5 py-1 rounded-full">
                      Phòng họp: {m.location}
                    </span>
                    <h4 className="text-xs font-bold text-gray-800">{m.title}</h4>
                    <div className="text-[11px] text-gray-500 flex items-center gap-1.5">
                      <Users size={12} className="text-gray-400" />
                      Thành phần: <span className="font-medium text-gray-700">{m.attendees}</span>
                    </div>
                  </div>
                  <div className="bg-slate-50 p-2.5 rounded-xl text-center md:col-span-1">
                    <span className="text-xs font-bold text-gray-700 block">Thời gian</span>
                    <span className="text-[11px] text-gray-500 block mt-0.5">
                      {new Date(m.dateTime).toLocaleString('vi-VN', {hour: '2-digit', minute:'2-digit', day: '2-digit', month: '2-digit'})}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right Column: Visual Charts & Quick Status */}
        <div className="space-y-6">
          
          {/* Quick Stats: Task Completion Progress (Custom SVG Chart) */}
          <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
            <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4">
              Biểu Đồ Tiến Độ Công Việc
            </h3>
            
            <div className="flex items-center justify-center py-4">
              <div className="relative flex items-center justify-center">
                <svg className="w-32 h-32 transform -rotate-90">
                  <circle 
                    cx="64" cy="64" r="50" 
                    stroke="#F1F5F9" strokeWidth="12" 
                    fill="transparent" 
                  />
                  <circle 
                    cx="64" cy="64" r="50" 
                    stroke="#4F46E5" strokeWidth="12" 
                    fill="transparent" 
                    strokeDasharray={314}
                    strokeDashoffset={314 - (314 * taskCompletionRate) / 100}
                    strokeLinecap="round"
                    className="transition-all duration-500"
                  />
                </svg>
                <div className="absolute text-center">
                  <span className="text-2xl font-extrabold text-gray-900">{taskCompletionRate}%</span>
                  <span className="text-[9px] text-gray-400 block font-medium uppercase mt-0.5">Hoàn thành</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 mt-4 text-center border-t border-gray-50 pt-4">
              <div>
                <span className="text-[10px] text-gray-400 font-semibold block">Chưa làm</span>
                <span className="text-sm font-bold text-gray-700 mt-0.5 block">{notStartedTasks}</span>
              </div>
              <div className="border-x border-gray-100">
                <span className="text-[10px] text-indigo-500 font-semibold block">Đang làm</span>
                <span className="text-sm font-bold text-indigo-600 mt-0.5 block">{processingTasks}</span>
              </div>
              <div>
                <span className="text-[10px] text-emerald-500 font-semibold block">Xong</span>
                <span className="text-sm font-bold text-emerald-600 mt-0.5 block">{completedTasks}</span>
              </div>
            </div>
          </div>

          {/* Quick System Stats: Assets & Students */}
          <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm space-y-4">
            <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider">
              Tài Sản & Thiết Bị Dạy Học
            </h3>
            
            {/* Asset Status Progress Bars */}
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-xs font-semibold text-gray-600 mb-1">
                  <span>Thiết bị hoạt động tốt</span>
                  <span>{goodAssets} thiết bị</span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div className="bg-emerald-500 h-full" style={{ width: `${(goodAssets / (assets.length || 1)) * 100}%` }}></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-semibold text-gray-600 mb-1">
                  <span>Thiết bị hỏng hóc/bảo trì</span>
                  <span>{damagedAssets + maintenanceAssets} thiết bị</span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div className="bg-amber-500 h-full" style={{ width: `${((damagedAssets + maintenanceAssets) / (assets.length || 1)) * 100}%` }}></div>
                </div>
              </div>
            </div>

            {/* Students Info */}
            <div className="bg-slate-50 p-4 rounded-xl flex items-center justify-between border border-gray-100">
              <div>
                <span className="text-[10px] text-gray-400 font-bold uppercase block">Tổng số học sinh</span>
                <span className="text-lg font-bold text-gray-800 mt-0.5 block">{students.length} em học sinh</span>
                <span className="text-[10px] text-indigo-600 mt-1 block">Khối 1A, 2A, 3B, 4A, 5A</span>
              </div>
              <div className="p-3 bg-indigo-50 rounded-xl text-indigo-600">
                <BookOpen size={20} />
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
