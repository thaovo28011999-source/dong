import React, { useState, useEffect } from 'react';
import { 
  User, 
  LeaveRequest, 
  Task, 
  Meeting, 
  Observation, 
  Emulation, 
  ProfessionalFile,
  SchoolSettings
} from '../types';
import { 
  BarChart3, 
  UserCheck, 
  FileText, 
  Calendar, 
  TrendingUp, 
  Search, 
  Award, 
  Clock, 
  ShieldAlert, 
  ArrowRight, 
  CheckCircle2, 
  XCircle, 
  AlertCircle, 
  BookOpen,
  ClipboardList,
  Sparkles,
  ChevronRight,
  UserCheck2,
  ListFilter
} from 'lucide-react';

interface StatsReportsProps {
  currentUser: User;
  settings: SchoolSettings;
  users: User[];
  leaveRequests: LeaveRequest[];
  tasks: Task[];
  meetings: Meeting[];
  observations: Observation[];
  emulation: Emulation[];
  professionalFiles: ProfessionalFile[];
  selectedUserId: string;
  onSelectUserId: (id: string) => void;
}

export default function StatsReports({
  currentUser,
  settings,
  users,
  leaveRequests,
  tasks,
  meetings,
  observations,
  emulation,
  professionalFiles,
  selectedUserId,
  onSelectUserId
}: StatsReportsProps) {
  // Tabs: 'summary' (school-wide) or 'individual' (per person)
  const [activeTab, setActiveTab] = useState<'summary' | 'individual'>('summary');
  
  // If parent selects a different user, automatically switch to individual tab to view them!
  useEffect(() => {
    if (selectedUserId && selectedUserId !== currentUser.id) {
      setActiveTab('individual');
    }
  }, [selectedUserId, currentUser.id]);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [roleFilter, setRoleFilter] = useState<string>('all');

  // Sync selectedUserId to current logged-in user if not admin/phoht/totruong
  const canViewAll = ['admin', 'phoht', 'totruong'].includes(currentUser.role);

  // Computed data helper for a specific user
  const getUserStats = (userId: string) => {
    const user = users.find(u => u.id === userId);
    if (!user) return null;

    // 1. Leave requests
    const userLeaves = leaveRequests.filter(lr => lr.teacherId === userId);
    const leavesCount = userLeaves.length;
    const leavesApproved = userLeaves.filter(lr => lr.status === 'approved').length;
    const leavesPending = userLeaves.filter(lr => lr.status === 'pending').length;
    const leavesRejected = userLeaves.filter(lr => lr.status === 'rejected').length;

    // 2. Tasks
    const userTasks = tasks.filter(t => t.assignedToId === userId);
    const tasksCount = userTasks.length;
    const tasksCompleted = userTasks.filter(t => t.status === 'completed').length;
    const tasksProcessing = userTasks.filter(t => t.status === 'processing').length;
    const tasksOverdue = userTasks.filter(t => t.status === 'overdue').length;
    const taskCompletionRate = tasksCount > 0 ? Math.round((tasksCompleted / tasksCount) * 100) : 0;

    // 3. Meetings (Attended vs Invited/Scheduled)
    // A user participates if meeting is completed and they checked in, or scheduled
    const userMeetingsAttended = meetings.filter(m => m.checkedInUsers.includes(userId)).length;
    const userMeetingsRead = meetings.filter(m => m.readUsers.includes(userId)).length;
    const totalMeetings = meetings.length;

    // 4. Observations (Classroom teaching observations)
    // Teacher being observed (received)
    const userObservationsReceived = observations.filter(obs => obs.teacherId === userId);
    const observationsReceivedCount = userObservationsReceived.length;
    const avgObservationScore = observationsReceivedCount > 0 
      ? (userObservationsReceived.reduce((acc, curr) => acc + curr.totalScore, 0) / observationsReceivedCount).toFixed(1)
      : '0.0';

    // 5. Emulation (Points & records)
    const userEmulations = emulation.filter(emu => emu.teacherId === userId);
    const emulationPoints = userEmulations.reduce((acc, curr) => {
      return acc + (curr.type === 'plus' ? curr.points : -Math.abs(curr.points));
    }, 100); // Base emulation point is 100

    // 6. Professional Files
    const userFiles = professionalFiles.filter(pf => pf.teacherId === userId);
    const filesCount = userFiles.length;
    const filesApproved = userFiles.filter(pf => pf.status === 'approved').length;

    return {
      user,
      leaves: {
        total: leavesCount,
        approved: leavesApproved,
        pending: leavesPending,
        rejected: leavesRejected,
        list: userLeaves
      },
      tasks: {
        total: tasksCount,
        completed: tasksCompleted,
        processing: tasksProcessing,
        overdue: tasksOverdue,
        completionRate: taskCompletionRate,
        list: userTasks
      },
      meetings: {
        attended: userMeetingsAttended,
        read: userMeetingsRead,
        total: totalMeetings,
        list: meetings.filter(m => m.checkedInUsers.includes(userId) || m.readUsers.includes(userId))
      },
      observations: {
        count: observationsReceivedCount,
        avgScore: avgObservationScore,
        list: userObservationsReceived
      },
      emulation: {
        points: emulationPoints,
        list: userEmulations
      },
      files: {
        total: filesCount,
        approved: filesApproved,
        list: userFiles
      }
    };
  };

  // Compile general school summary for all users
  const staffSummaries = users.map(user => {
    const stats = getUserStats(user.id);
    return {
      id: user.id,
      fullName: user.fullName,
      roleLabel: user.roleLabel,
      role: user.role,
      department: user.department,
      leavesCount: stats?.leaves.total || 0,
      leavesApproved: stats?.leaves.approved || 0,
      tasksCount: stats?.tasks.total || 0,
      tasksCompleted: stats?.tasks.completed || 0,
      taskCompletionRate: stats?.tasks.completionRate || 0,
      meetingsAttended: stats?.meetings.attended || 0,
      filesSubmitted: stats?.files.total || 0,
      emulationPoints: stats?.emulation.points || 100,
      observationsCount: stats?.observations.count || 0
    };
  });

  // Filtered staff list for the summary table
  const filteredStaff = staffSummaries.filter(staff => {
    const matchSearch = staff.fullName.toLowerCase().includes(searchTerm.toLowerCase()) || 
                        staff.department.toLowerCase().includes(searchTerm.toLowerCase());
    const matchRole = roleFilter === 'all' || staff.role === roleFilter;
    return matchSearch && matchRole;
  });

  // Select an individual from table and jump to detail tab
  const handleViewDetail = (userId: string) => {
    onSelectUserId(userId);
    setActiveTab('individual');
  };

  const selectedStats = getUserStats(selectedUserId);

  return (
    <div className="space-y-6" id="stats-reports-container">
      {/* Module Title Banner */}
      <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-indigo-600 font-bold text-xs uppercase tracking-wider mb-1">
            <BarChart3 size={16} />
            Hồ sơ báo cáo thống kê chuyên sâu
          </div>
          <h1 className="text-xl font-extrabold text-gray-900 tracking-tight">Thống kê & Đánh giá Cán bộ</h1>
          <p className="text-xs text-gray-500 mt-1">
            Báo cáo chi tiết về tỷ lệ xin phép, tần suất hội họp, tiến độ hoàn thành nhiệm vụ và điểm thi đua khen thưởng của giáo viên.
          </p>
        </div>

        {/* Tab Selector */}
        <div className="flex items-center bg-slate-100 p-1.5 rounded-xl self-start md:self-auto shrink-0">
          <button
            onClick={() => setActiveTab('summary')}
            className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              activeTab === 'summary' 
                ? 'bg-white text-indigo-700 shadow-sm' 
                : 'text-gray-500 hover:text-gray-900'
            }`}
          >
            Tổng quan Trường học
          </button>
          <button
            onClick={() => setActiveTab('individual')}
            className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              activeTab === 'individual' 
                ? 'bg-white text-indigo-700 shadow-sm' 
                : 'text-gray-500 hover:text-gray-900'
            }`}
          >
            Báo cáo Cá nhân Chi tiết
          </button>
        </div>
      </div>

      {/* SUMMARY TAB: General School Statistics & Staff Comparison Table */}
      {activeTab === 'summary' && (
        <div className="space-y-6 animate-in fade-in duration-150">
          
          {/* Top Stat Cards Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            
            <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-xs flex items-center justify-between">
              <div>
                <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Tổng số giáo viên</span>
                <span className="text-xl font-extrabold text-gray-900 block mt-1">
                  {users.filter(u => u.role === 'giaovien' || u.role === 'totruong').length} Cán bộ
                </span>
                <span className="text-[10px] text-gray-400 mt-1 block">Thuộc các tổ chuyên môn</span>
              </div>
              <div className="p-3 bg-indigo-50 rounded-xl text-indigo-600">
                <UserCheck size={20} />
              </div>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-xs flex items-center justify-between">
              <div>
                <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Tổng lượt xin phép</span>
                <span className="text-xl font-extrabold text-gray-900 block mt-1">
                  {leaveRequests.length} Lượt
                </span>
                <span className="text-[10px] text-emerald-600 font-semibold mt-1 flex items-center gap-1">
                  • {leaveRequests.filter(lr => lr.status === 'approved').length} lượt đã duyệt
                </span>
              </div>
              <div className="p-3 bg-teal-50 rounded-xl text-teal-600">
                <Calendar size={20} />
              </div>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-xs flex items-center justify-between">
              <div>
                <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Nhiệm vụ hoàn thành</span>
                <span className="text-xl font-extrabold text-gray-900 block mt-1">
                  {tasks.filter(t => t.status === 'completed').length} / {tasks.length}
                </span>
                <span className="text-[10px] text-indigo-600 font-semibold mt-1">
                  Tỷ lệ {Math.round((tasks.filter(t => t.status === 'completed').length / (tasks.length || 1)) * 100)}% toàn trường
                </span>
              </div>
              <div className="p-3 bg-indigo-50 rounded-xl text-indigo-600">
                <TrendingUp size={20} />
              </div>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-xs flex items-center justify-between">
              <div>
                <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Cuộc họp đã lập lịch</span>
                <span className="text-xl font-extrabold text-gray-900 block mt-1">
                  {meetings.length} Cuộc họp
                </span>
                <span className="text-[10px] text-gray-400 mt-1 block">Phối hợp & Chuyên môn</span>
              </div>
              <div className="p-3 bg-amber-50 rounded-xl text-amber-600">
                <FileText size={20} />
              </div>
            </div>
            
          </div>

          {/* Main Comparison Table Card */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-xs overflow-hidden">
            <div className="p-5 border-b border-gray-100 bg-slate-50/50 flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div>
                <h3 className="text-xs font-bold text-gray-900 uppercase tracking-wider">
                  Bảng tổng hợp học vụ & hoạt động của cán bộ giáo viên
                </h3>
                <p className="text-[10px] text-gray-400 mt-0.5">So sánh nhanh các chỉ số nghỉ phép, hội họp, giao việc và thi đua khen thưởng.</p>
              </div>

              {/* Filters & Search */}
              <div className="flex flex-wrap items-center gap-2">
                {/* Search */}
                <div className="relative">
                  <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Tìm kiếm họ tên, tổ bộ môn..."
                    className="pl-8 pr-3 py-1.5 border border-gray-200 rounded-xl text-[11px] focus:outline-none focus:ring-2 focus:ring-indigo-500/20 w-44 font-medium"
                  />
                </div>

                {/* Role Filter */}
                <div className="flex items-center gap-1.5 bg-white border border-gray-200 px-2.5 py-1.5 rounded-xl">
                  <ListFilter size={11} className="text-gray-400" />
                  <select
                    value={roleFilter}
                    onChange={(e) => setRoleFilter(e.target.value)}
                    className="text-[11px] bg-transparent text-gray-600 font-bold focus:outline-none"
                  >
                    <option value="all">Tất cả chức danh</option>
                    <option value="admin">Hiệu trưởng</option>
                    <option value="phoht">Phó Hiệu trưởng</option>
                    <option value="totruong">Tổ trưởng chuyên môn</option>
                    <option value="giaovien">Giáo viên giảng dạy</option>
                    <option value="vanphong">Văn phòng / Hành chính</option>
                    <option value="thietbi">Quản trị Thiết bị</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-gray-600">
                <thead className="bg-slate-100 text-[10px] text-gray-500 font-bold uppercase tracking-wider border-b border-gray-100">
                  <tr>
                    <th className="p-4">Cán bộ giáo viên</th>
                    <th className="p-4">Tổ / Chức vụ</th>
                    <th className="p-4 text-center">Nghỉ phép (Đã duyệt)</th>
                    <th className="p-4 text-center">Đi họp (Điểm danh)</th>
                    <th className="p-4 text-center">Nhiệm vụ hoàn thành</th>
                    <th className="p-4 text-center">Hồ sơ nộp</th>
                    <th className="p-4 text-center">Thi đua lũy kế</th>
                    <th className="p-4 text-center">Hành động</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {filteredStaff.length > 0 ? (
                    filteredStaff.map(staff => (
                      <tr key={staff.id} className="hover:bg-indigo-50/20 transition-all font-semibold text-gray-700">
                        <td className="p-4">
                          <div className="flex items-center gap-2.5">
                            <div className="w-8 h-8 rounded-full bg-slate-100 text-slate-600 font-bold flex items-center justify-center text-xs">
                              {staff.fullName.charAt(0)}
                            </div>
                            <div>
                              <span className="text-gray-900 block text-xs">{staff.fullName}</span>
                              <span className="text-[10px] text-gray-400 font-medium block">ID: {staff.id}</span>
                            </div>
                          </div>
                        </td>
                        <td className="p-4">
                          <span className="text-gray-800 block text-xs">{staff.roleLabel}</span>
                          <span className="text-[10px] text-gray-400 font-medium block">{staff.department}</span>
                        </td>
                        <td className="p-4 text-center">
                          <div className="inline-flex items-center gap-1 bg-slate-100 px-2 py-1 rounded-lg">
                            <span className="text-gray-900 font-bold text-xs">{staff.leavesCount}</span>
                            <span className="text-[10px] text-gray-400">({staff.leavesApproved} duyệt)</span>
                          </div>
                        </td>
                        <td className="p-4 text-center">
                          <div className="inline-flex items-center gap-1.5 bg-slate-100 px-2.5 py-1 rounded-lg text-emerald-700">
                            <UserCheck2 size={12} />
                            <span className="font-bold text-xs">{staff.meetingsAttended} cuộc</span>
                          </div>
                        </td>
                        <td className="p-4 text-center">
                          <div className="flex flex-col items-center">
                            <span className="font-bold text-gray-800 text-xs">{staff.tasksCompleted}/{staff.tasksCount}</span>
                            {/* Tiny Progress Bar */}
                            <div className="w-16 bg-gray-100 h-1.5 rounded-full overflow-hidden mt-1">
                              <div className="bg-indigo-600 h-full" style={{ width: `${staff.taskCompletionRate}%` }}></div>
                            </div>
                            <span className="text-[9px] text-indigo-600 mt-0.5">{staff.taskCompletionRate}%</span>
                          </div>
                        </td>
                        <td className="p-4 text-center">
                          <span className="bg-slate-100 text-slate-700 font-bold text-[11px] px-2 py-1 rounded-lg">
                            {staff.filesSubmitted} hồ sơ
                          </span>
                        </td>
                        <td className="p-4 text-center">
                          <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                            staff.emulationPoints >= 100 
                              ? 'bg-emerald-50 text-emerald-700' 
                              : 'bg-rose-50 text-rose-700'
                          }`}>
                            {staff.emulationPoints} điểm
                          </span>
                        </td>
                        <td className="p-4 text-center">
                          <button
                            onClick={() => handleViewDetail(staff.id)}
                            className="p-1.5 text-indigo-600 hover:bg-indigo-50 hover:text-indigo-800 rounded-lg transition inline-flex items-center gap-1 text-[11px] font-bold cursor-pointer"
                            title="Xem chi tiết báo cáo"
                          >
                            Chi tiết <ChevronRight size={14} />
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={8} className="p-8 text-center text-gray-400 font-medium">
                        Không tìm thấy cán bộ phù hợp với tiêu chí tìm kiếm.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* INDIVIDUAL TAB: Comprehensive Metrics & Logs of a Chosen Teacher */}
      {activeTab === 'individual' && selectedStats && (
        <div className="space-y-6 animate-in fade-in duration-150">
          
          {/* Individual Picker Bar */}
          <div className="bg-indigo-50/50 p-4 rounded-2xl border border-indigo-100/50 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2">
              <Sparkles size={16} className="text-indigo-600" />
              <span className="font-bold text-indigo-900">Chọn cán bộ giáo viên để xuất báo cáo:</span>
            </div>
            
            {canViewAll ? (
              <select
                value={selectedUserId}
                onChange={(e) => onSelectUserId(e.target.value)}
                className="bg-white border border-indigo-200 px-3 py-1.5 rounded-xl font-bold text-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              >
                {users.map(u => (
                  <option key={u.id} value={u.id}>
                    {u.fullName} ({u.roleLabel})
                  </option>
                ))}
              </select>
            ) : (
              <span className="font-extrabold text-indigo-950 bg-indigo-100/80 px-3 py-1 rounded-xl">
                {currentUser.fullName} ({currentUser.roleLabel})
              </span>
            )}
          </div>

          {/* Profile Quick Summary Panel */}
          <div className="bg-white rounded-3xl border border-gray-100 p-6 shadow-xs flex flex-col md:flex-row items-start md:items-center gap-5 justify-between">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-indigo-600 text-white rounded-full font-extrabold flex items-center justify-center text-xl shadow-lg shadow-indigo-100">
                {selectedStats.user.fullName.charAt(0)}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-base font-extrabold text-gray-900">{selectedStats.user.fullName}</h2>
                  <span className="bg-indigo-50 text-indigo-700 font-bold text-[10px] px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                    {selectedStats.user.roleLabel}
                  </span>
                </div>
                <p className="text-xs text-gray-500 mt-1">
                  Đơn vị chuyên môn: <strong className="text-gray-700">{selectedStats.user.department}</strong> | Email: {selectedStats.user.email} | SĐT: {selectedStats.user.phone}
                </p>
              </div>
            </div>

            {/* Overall Score Badge */}
            <div className="bg-slate-50 p-4 rounded-2xl border border-gray-100/70 text-center shrink-0 w-full md:w-auto">
              <span className="text-[10px] text-gray-400 font-bold uppercase block tracking-wider">Điểm thi đua thi đua lũy kế</span>
              <span className="text-2xl font-black text-indigo-600 block mt-1">{selectedStats.emulation.points}</span>
              <span className="text-[10px] text-emerald-600 font-semibold block mt-1">Hạng xuất sắc cuối kì</span>
            </div>
          </div>

          {/* Individual Detailed Metric Boxes */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            
            {/* Box 1: Leave statistics */}
            <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-xs space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Yêu cầu nghỉ phép</span>
                <div className="p-2 bg-rose-50 text-rose-600 rounded-xl">
                  <Clock size={16} />
                </div>
              </div>
              <div>
                <span className="text-2xl font-black text-gray-900 block">{selectedStats.leaves.total} lần</span>
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[10px] text-gray-500 mt-1 font-semibold">
                  <span className="text-emerald-600">Approved: {selectedStats.leaves.approved}</span>
                  <span className="text-amber-500">Pending: {selectedStats.leaves.pending}</span>
                </div>
              </div>
            </div>

            {/* Box 2: Meetings */}
            <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-xs space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Hội họp & Sự kiện</span>
                <div className="p-2 bg-amber-50 text-amber-600 rounded-xl">
                  <Calendar size={16} />
                </div>
              </div>
              <div>
                <span className="text-2xl font-black text-gray-900 block">{selectedStats.meetings.attended} lần</span>
                <span className="text-[10px] text-gray-400 mt-1 block font-semibold">
                  Đã xem thông báo: {selectedStats.meetings.read}/{selectedStats.meetings.total} cuộc họp
                </span>
              </div>
            </div>

            {/* Box 3: Tasks */}
            <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-xs space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Tiến độ nhiệm vụ</span>
                <div className="p-2 bg-indigo-50 text-indigo-600 rounded-xl">
                  <ClipboardList size={16} />
                </div>
              </div>
              <div>
                <span className="text-2xl font-black text-gray-900 block">{selectedStats.tasks.completionRate}%</span>
                <span className="text-[10px] text-indigo-600 mt-1 block font-semibold">
                  Xong {selectedStats.tasks.completed}/{selectedStats.tasks.total} việc | Trễ hạn: {selectedStats.tasks.overdue}
                </span>
              </div>
            </div>

            {/* Box 4: Observations / Professional */}
            <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-xs space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Chuyên môn & Giáo án</span>
                <div className="p-2 bg-teal-50 text-teal-600 rounded-xl">
                  <Award size={16} />
                </div>
              </div>
              <div>
                <span className="text-2xl font-black text-gray-900 block">{selectedStats.observations.count} tiết</span>
                <span className="text-[10px] text-gray-500 mt-1 block font-semibold">
                  Điểm dự giờ TB: <span className="text-teal-600 font-bold">{selectedStats.observations.avgScore}đ</span> | Hồ sơ nộp: {selectedStats.files.total}
                </span>
              </div>
            </div>

          </div>

          {/* Historical Logs Accordion & Details list */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* Column Left: Leave Request Log & Meeting Log */}
            <div className="space-y-6">
              
              {/* Leave Requests Log Box */}
              <div className="bg-white rounded-3xl border border-gray-100 p-5 shadow-xs">
                <h3 className="text-xs font-bold text-gray-900 uppercase tracking-wider flex items-center gap-2 mb-4">
                  <Calendar size={14} className="text-indigo-600" />
                  Nhật ký xin phép nghỉ dạy & dạy thay ({selectedStats.leaves.total} bản ghi)
                </h3>
                
                <div className="space-y-3 max-h-[300px] overflow-y-auto pr-1">
                  {selectedStats.leaves.list.length > 0 ? (
                    selectedStats.leaves.list.map(lr => (
                      <div key={lr.id} className="p-3.5 bg-slate-50 rounded-2xl border border-slate-100 space-y-2 text-xs">
                        <div className="flex items-center justify-between">
                          <span className="bg-indigo-50 text-indigo-700 font-bold text-[9px] px-2 py-0.5 rounded-full">
                            {lr.typeLabel}
                          </span>
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                            lr.status === 'approved' ? 'bg-emerald-50 text-emerald-700' :
                            lr.status === 'pending' ? 'bg-amber-50 text-amber-700' : 'bg-rose-50 text-rose-700'
                          }`}>
                            {lr.status === 'approved' ? 'Đã duyệt' : lr.status === 'pending' ? 'Chờ duyệt' : 'Từ chối'}
                          </span>
                        </div>
                        <div className="text-gray-800">
                          <p className="font-semibold"><span className="text-gray-400">Thời gian:</span> {lr.startDate} đến {lr.endDate}</p>
                          <p className="mt-1 font-medium"><span className="text-gray-400">Lý do nghỉ:</span> {lr.reason}</p>
                          {lr.evidence && <p className="mt-1 text-[10px] text-indigo-600 italic font-medium">Minh chứng: {lr.evidence}</p>}
                        </div>
                        {lr.approverName && (
                          <div className="text-[10px] text-gray-400 pt-1.5 border-t border-slate-200/50 flex items-center justify-between">
                            <span>Người duyệt: <strong className="text-gray-600 font-semibold">{lr.approverName}</strong></span>
                            {lr.responseNote && <span className="italic">"{lr.responseNote}"</span>}
                          </div>
                        )}
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-8 text-gray-400 font-semibold text-xs">
                      Không có bản ghi nghỉ phép nào của cán bộ này.
                    </div>
                  )}
                </div>
              </div>

              {/* Meetings attended / read */}
              <div className="bg-white rounded-3xl border border-gray-100 p-5 shadow-xs">
                <h3 className="text-xs font-bold text-gray-900 uppercase tracking-wider flex items-center gap-2 mb-4">
                  <UserCheck size={14} className="text-amber-500" />
                  Lịch sử hội họp & Điểm danh ({selectedStats.meetings.attended} buổi tham gia)
                </h3>
                
                <div className="space-y-3 max-h-[300px] overflow-y-auto pr-1">
                  {meetings.map(m => {
                    const checkedIn = m.checkedInUsers.includes(selectedUserId);
                    const read = m.readUsers.includes(selectedUserId);
                    return (
                      <div key={m.id} className="p-3 bg-slate-50/70 rounded-2xl border border-slate-100 flex items-center justify-between gap-3 text-xs">
                        <div className="min-w-0">
                          <h4 className="font-bold text-gray-800 truncate">{m.title}</h4>
                          <span className="text-[10px] text-gray-400 block mt-1">Lập lịch: {new Date(m.dateTime).toLocaleString('vi-VN')} | {m.location}</span>
                        </div>
                        
                        <div className="shrink-0 flex items-center gap-1.5">
                          {checkedIn ? (
                            <span className="bg-emerald-50 text-emerald-700 font-bold text-[10px] px-2 py-1 rounded-lg flex items-center gap-0.5">
                              <CheckCircle2 size={10} /> Có mặt
                            </span>
                          ) : read ? (
                            <span className="bg-indigo-50 text-indigo-700 font-bold text-[10px] px-2 py-1 rounded-lg">
                              Đã xem thông báo
                            </span>
                          ) : (
                            <span className="bg-gray-100 text-gray-400 font-bold text-[10px] px-2 py-1 rounded-lg">
                              Vắng mặt / Chưa xem
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

            </div>

            {/* Column Right: Task Log & Emulation plus observations */}
            <div className="space-y-6">
              
              {/* Task list and completion status */}
              <div className="bg-white rounded-3xl border border-gray-100 p-5 shadow-xs">
                <h3 className="text-xs font-bold text-gray-900 uppercase tracking-wider flex items-center gap-2 mb-4">
                  <ClipboardList size={14} className="text-indigo-600" />
                  Nhiệm vụ được giao & Trạng thái công việc ({selectedStats.tasks.total} việc)
                </h3>
                
                <div className="space-y-3 max-h-[300px] overflow-y-auto pr-1">
                  {selectedStats.tasks.list.length > 0 ? (
                    selectedStats.tasks.list.map(t => (
                      <div key={t.id} className="p-3.5 bg-slate-50 rounded-2xl border border-slate-100 space-y-2 text-xs">
                        <div className="flex items-center justify-between">
                          <h4 className="font-bold text-gray-800">{t.title}</h4>
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                            t.status === 'completed' ? 'bg-emerald-50 text-emerald-700' :
                            t.status === 'processing' ? 'bg-indigo-50 text-indigo-700' : 'bg-rose-50 text-rose-700'
                          }`}>
                            {t.status === 'completed' ? 'Đã hoàn thành' : t.status === 'processing' ? 'Đang thực hiện' : 'Quá hạn'}
                          </span>
                        </div>
                        <p className="text-gray-500 leading-relaxed font-semibold">{t.description}</p>
                        
                        <div className="flex items-center justify-between text-[10px] text-gray-400 pt-1 border-t border-gray-100 font-semibold">
                          <span>Hạn chót: <strong className="text-gray-600">{t.deadline}</strong></span>
                          {t.evidence && <span className="text-indigo-600 font-bold italic">Có minh chứng nộp báo cáo</span>}
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-8 text-gray-400 font-semibold text-xs">
                      Không có nhiệm vụ nào được phân công cho cán bộ này.
                    </div>
                  )}
                </div>
              </div>

              {/* Emulation Log & Observations detail */}
              <div className="bg-white rounded-3xl border border-gray-100 p-5 shadow-xs">
                <h3 className="text-xs font-bold text-gray-900 uppercase tracking-wider flex items-center gap-2 mb-4">
                  <Award size={14} className="text-emerald-600" />
                  Lịch sử thi đua, khen thưởng & Dự giờ đánh giá
                </h3>
                
                <div className="space-y-3 max-h-[300px] overflow-y-auto pr-1">
                  {/* Observation records */}
                  {selectedStats.observations.list.map(obs => (
                    <div key={obs.id} className="p-3.5 bg-emerald-50/20 rounded-2xl border border-emerald-100 space-y-2 text-xs">
                      <div className="flex items-center justify-between">
                        <span className="bg-emerald-50 text-emerald-800 font-bold text-[9px] px-2 py-0.5 rounded-full">
                          Dự giờ: {obs.className} | {obs.subject}
                        </span>
                        <span className="text-emerald-700 font-extrabold text-[11px]">
                          Điểm số: {obs.totalScore}đ ({obs.rating})
                        </span>
                      </div>
                      <p className="font-bold text-gray-800">Bài giảng: {obs.lessonName}</p>
                      <p className="text-gray-500 font-medium leading-relaxed italic">"{obs.comments}"</p>
                      <div className="text-[10px] text-gray-400 pt-1.5 border-t border-emerald-100/30">
                        Người dự: <strong className="text-gray-600 font-semibold">{obs.observerName}</strong> ngày {obs.date}
                      </div>
                    </div>
                  ))}

                  {/* Emulation plus/minus logs */}
                  {selectedStats.emulation.list.map(emu => (
                    <div key={emu.id} className={`p-3.5 rounded-2xl border text-xs space-y-1 ${
                      emu.type === 'plus' ? 'bg-emerald-50/10 border-emerald-100' : 'bg-rose-50/10 border-rose-100'
                    }`}>
                      <div className="flex items-center justify-between font-bold">
                        <span className={emu.type === 'plus' ? 'text-emerald-700' : 'text-rose-700'}>
                          {emu.type === 'plus' ? 'Cộng điểm thi đua' : 'Trừ điểm thi đua'}
                        </span>
                        <span className={emu.type === 'plus' ? 'text-emerald-800' : 'text-rose-800'}>
                          {emu.type === 'plus' ? `+${emu.points}` : `-${emu.points}`} Điểm
                        </span>
                      </div>
                      <p className="text-gray-600 font-semibold">{emu.reason}</p>
                      <div className="text-[10px] text-gray-400 flex items-center justify-between pt-1 border-t border-gray-100">
                        <span>Ngày chứng minh: {emu.evidenceDate}</span>
                        <span>Người duyệt: {emu.approvedBy}</span>
                      </div>
                    </div>
                  ))}

                  {selectedStats.observations.list.length === 0 && selectedStats.emulation.list.length === 0 && (
                    <div className="text-center py-8 text-gray-400 font-semibold text-xs">
                      Chưa có dữ liệu khen thưởng, thi đua hay dự giờ đánh giá nào.
                    </div>
                  )}
                </div>
              </div>

            </div>

          </div>

        </div>
      )}
    </div>
  );
}
