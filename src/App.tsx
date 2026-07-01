import React, { useState, useEffect } from 'react';
import { 
  User, 
  TeacherProfile, 
  Certificate, 
  LeaveRequest, 
  SubstituteAssignment, 
  TimetableItem, 
  Document, 
  Task, 
  WeeklyPlan, 
  Meeting, 
  Notification, 
  ProfessionalFile, 
  Observation, 
  Inspection, 
  Emulation, 
  Asset, 
  Book, 
  Student, 
  HealthRecord, 
  SchoolSettings,
  INITIAL_SETTINGS,
  INITIAL_USERS,
  INITIAL_TEACHERS,
  INITIAL_CERTIFICATES,
  INITIAL_LEAVE_REQUESTS,
  INITIAL_SUBSTITUTES,
  INITIAL_TIMETABLE,
  INITIAL_DOCUMENTS,
  INITIAL_TASKS,
  INITIAL_WEEKLY_PLANS,
  INITIAL_MEETINGS,
  INITIAL_NOTIFICATIONS,
  INITIAL_PROFESSIONAL_FILES,
  INITIAL_OBSERVATIONS,
  INITIAL_INSPECTIONS,
  INITIAL_EMULATION,
  INITIAL_ASSETS,
  INITIAL_BOOKS,
  INITIAL_STUDENTS,
  INITIAL_HEALTH
} from './types';

// Importing Custom Views
import Login from './components/Login';
import AppLayout from './components/AppLayout';
import Dashboard from './components/Dashboard';
import Accounts from './components/Accounts';
import Teachers from './components/Teachers';
import LeaveAndSubstitute from './components/LeaveAndSubstitute';
import Academics from './components/Academics';
import AdminWork from './components/AdminWork';
import LogisticsAndStudents from './components/LogisticsAndStudents';
import StatsReports from './components/StatsReports';
import AIAssistant from './components/AIAssistant';
import NotificationsInbox from './components/NotificationsInbox';
import AppsScriptExport from './components/AppsScriptExport';

export default function App() {
  // Global States
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('school_management_user');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        // ignore
      }
    }
    return null;
  });

  const [settings, setSettings] = useState<SchoolSettings>(() => {
    const saved = localStorage.getItem('school_management_settings');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        // ignore
      }
    }
    return INITIAL_SETTINGS;
  });

  const [users, setUsers] = useState<User[]>(() => {
    const saved = localStorage.getItem('school_management_users');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        // ignore
      }
    }
    return INITIAL_USERS;
  });

  const [teachers, setTeachers] = useState<TeacherProfile[]>(() => {
    const saved = localStorage.getItem('school_management_teachers');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        // ignore
      }
    }
    return INITIAL_TEACHERS;
  });

  const getLocalStorageItem = <T,>(key: string, defaultValue: T): T => {
    const saved = localStorage.getItem(key);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        // ignore
      }
    }
    return defaultValue;
  };

  const [certificates, setCertificates] = useState<Certificate[]>(() => getLocalStorageItem('school_management_certificates', INITIAL_CERTIFICATES));
  const [leaveRequests, setLeaveRequests] = useState<LeaveRequest[]>(() => getLocalStorageItem('school_management_leaveRequests', INITIAL_LEAVE_REQUESTS));
  const [substitutes, setSubstitutes] = useState<SubstituteAssignment[]>(() => getLocalStorageItem('school_management_substitutes', INITIAL_SUBSTITUTES));
  const [timetable] = useState<TimetableItem[]>(INITIAL_TIMETABLE);
  const [documents, setDocuments] = useState<Document[]>(() => getLocalStorageItem('school_management_documents', INITIAL_DOCUMENTS));
  const [tasks, setTasks] = useState<Task[]>(() => getLocalStorageItem('school_management_tasks', INITIAL_TASKS));
  const [weeklyPlans, setWeeklyPlans] = useState<WeeklyPlan[]>(() => getLocalStorageItem('school_management_weeklyPlans', INITIAL_WEEKLY_PLANS));
  const [meetings, setMeetings] = useState<Meeting[]>(() => getLocalStorageItem('school_management_meetings', INITIAL_MEETINGS));
  const [notifications, setNotifications] = useState<Notification[]>(() => getLocalStorageItem('school_management_notifications', INITIAL_NOTIFICATIONS));
  const [professionalFiles, setProfessionalFiles] = useState<ProfessionalFile[]>(() => getLocalStorageItem('school_management_professionalFiles', INITIAL_PROFESSIONAL_FILES));
  const [observations, setObservations] = useState<Observation[]>(() => getLocalStorageItem('school_management_observations', INITIAL_OBSERVATIONS));
  const [inspections, setInspections] = useState<Inspection[]>(() => getLocalStorageItem('school_management_inspections', INITIAL_INSPECTIONS));
  const [emulation, setEmulation] = useState<Emulation[]>(() => getLocalStorageItem('school_management_emulation', INITIAL_EMULATION));
  const [assets, setAssets] = useState<Asset[]>(() => getLocalStorageItem('school_management_assets', INITIAL_ASSETS));
  const [books, setBooks] = useState<Book[]>(() => getLocalStorageItem('school_management_books', INITIAL_BOOKS));
  const [students, setStudents] = useState<Student[]>(() => getLocalStorageItem('school_management_students', INITIAL_STUDENTS));
  const [healthRecords, setHealthRecords] = useState<HealthRecord[]>(() => getLocalStorageItem('school_management_healthRecords', INITIAL_HEALTH));

  const [activeModule, setActiveModule] = useState<string>('dashboard');
  const [selectedReportsUserId, setSelectedReportsUserId] = useState<string | null>(null);

  // Derived current user to ensure any updates in users state propagate instantly to active user details
  const activeUser = currentUser ? (users.find(u => u.id === currentUser.id) || currentUser) : null;

  // Persist states to localStorage
  useEffect(() => {
    localStorage.setItem('school_management_users', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem('school_management_teachers', JSON.stringify(teachers));
  }, [teachers]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('school_management_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('school_management_user');
    }
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('school_management_certificates', JSON.stringify(certificates));
  }, [certificates]);

  useEffect(() => {
    localStorage.setItem('school_management_leaveRequests', JSON.stringify(leaveRequests));
  }, [leaveRequests]);

  useEffect(() => {
    localStorage.setItem('school_management_substitutes', JSON.stringify(substitutes));
  }, [substitutes]);

  useEffect(() => {
    localStorage.setItem('school_management_documents', JSON.stringify(documents));
  }, [documents]);

  useEffect(() => {
    localStorage.setItem('school_management_tasks', JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem('school_management_weeklyPlans', JSON.stringify(weeklyPlans));
  }, [weeklyPlans]);

  useEffect(() => {
    localStorage.setItem('school_management_meetings', JSON.stringify(meetings));
  }, [meetings]);

  useEffect(() => {
    localStorage.setItem('school_management_notifications', JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem('school_management_professionalFiles', JSON.stringify(professionalFiles));
  }, [professionalFiles]);

  useEffect(() => {
    localStorage.setItem('school_management_observations', JSON.stringify(observations));
  }, [observations]);

  useEffect(() => {
    localStorage.setItem('school_management_inspections', JSON.stringify(inspections));
  }, [inspections]);

  useEffect(() => {
    localStorage.setItem('school_management_emulation', JSON.stringify(emulation));
  }, [emulation]);

  useEffect(() => {
    localStorage.setItem('school_management_assets', JSON.stringify(assets));
  }, [assets]);

  useEffect(() => {
    localStorage.setItem('school_management_books', JSON.stringify(books));
  }, [books]);

  useEffect(() => {
    localStorage.setItem('school_management_students', JSON.stringify(students));
  }, [students]);

  useEffect(() => {
    localStorage.setItem('school_management_healthRecords', JSON.stringify(healthRecords));
  }, [healthRecords]);

  // --- STATE HANDLERS ---

  // Add notification helper
  const addSystemNotification = (title: string, content: string, receiverRole: string = 'all') => {
    const newNotif: Notification = {
      id: 'N' + Math.floor(Math.random() * 10000).toString(),
      senderId: 'SYSTEM',
      senderName: 'Hệ Thống',
      receiverRole: receiverRole as any,
      title,
      content,
      type: 'general',
      status: 'unread',
      createdAt: new Date().toISOString()
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  // Login handler
  const handleLogin = (user: User) => {
    setCurrentUser(user);
    setActiveModule('dashboard');
  };

  // Logout handler
  const handleLogout = () => {
    setCurrentUser(null);
  };

  // Accounts CRUD
  const handleAddUser = (newUser: User) => {
    setUsers(prev => [...prev, newUser]);
    addSystemNotification(
      'Tài khoản mới được khởi tạo',
      `Tài khoản ${newUser.username} (${newUser.fullName}) vừa được cấp quyền truy cập hệ thống.`
    );
  };

  const handleUpdateUser = (id: string, updatedFields: Partial<User>) => {
    setUsers(prev => prev.map(u => u.id === id ? { ...u, ...updatedFields } : u));

    // Mutual Sync: Sync update to corresponding teacher profile
    const targetTeacherId = id.replace('U', 'T');
    setTeachers(prev => prev.map(t => {
      if (t.id === targetTeacherId) {
        const syncFields: Partial<TeacherProfile> = {};
        if (updatedFields.fullName) syncFields.fullName = updatedFields.fullName;
        if (updatedFields.email) syncFields.email = updatedFields.email;
        if (updatedFields.phone) syncFields.phone = updatedFields.phone;
        if (updatedFields.department) syncFields.department = updatedFields.department;
        return { ...t, ...syncFields };
      }
      return t;
    }));

    // If Principal (U01) name is changed, update settings.principalName
    if (id === 'U01' && updatedFields.fullName) {
      setSettings(prev => {
        const nextSettings = { ...prev, principalName: updatedFields.fullName! };
        localStorage.setItem('school_management_settings', JSON.stringify(nextSettings));
        return nextSettings;
      });
    }
  };

  const handleDeleteUser = (id: string) => {
    setUsers(prev => prev.filter(u => u.id !== id));
  };

  // Teacher Profiles CRUD
  const handleAddTeacher = (newTeacher: TeacherProfile) => {
    setTeachers(prev => [...prev, newTeacher]);
  };

  const handleUpdateTeacher = (id: string, updatedFields: Partial<TeacherProfile>) => {
    setTeachers(prev => prev.map(t => t.id === id ? { ...t, ...updatedFields } : t));

    // Mutual Sync: Sync update to corresponding user account
    const targetUserId = id.replace('T', 'U');
    setUsers(prev => prev.map(u => {
      if (u.id === targetUserId) {
        const syncFields: Partial<User> = {};
        if (updatedFields.fullName) syncFields.fullName = updatedFields.fullName;
        if (updatedFields.email) syncFields.email = updatedFields.email;
        if (updatedFields.phone) syncFields.phone = updatedFields.phone;
        if (updatedFields.department) syncFields.department = updatedFields.department;
        return { ...u, ...syncFields };
      }
      return u;
    }));

    // If Principal (T01) name is changed, update settings.principalName
    if (id === 'T01' && updatedFields.fullName) {
      setSettings(prev => {
        const nextSettings = { ...prev, principalName: updatedFields.fullName! };
        localStorage.setItem('school_management_settings', JSON.stringify(nextSettings));
        return nextSettings;
      });
    }
  };

  const handleDeleteTeacher = (id: string) => {
    setTeachers(prev => prev.filter(t => t.id !== id));
  };

  // Certificates CRUD
  const handleAddCertificate = (newCert: Certificate) => {
    setCertificates(prev => [...prev, newCert]);
  };

  const handleDeleteCertificate = (id: string) => {
    setCertificates(prev => prev.filter(c => c.id !== id));
  };

  // Leave Requests approval and trigger sub list
  const handleAddLeaveRequest = (req: LeaveRequest) => {
    setLeaveRequests(prev => [req, ...prev]);
    // Notify administrators
    const adminNotif: Notification = {
      id: 'N' + Math.floor(Math.random() * 10000).toString(),
      senderId: req.teacherId,
      senderName: req.teacherName,
      receiverRole: 'admin',
      title: `Đơn xin nghỉ phép mới của ${req.teacherName}`,
      content: `Lý do: ${req.reason}. Thời gian: ${req.startDate} đến ${req.endDate}. Cần xem xét phê duyệt.`,
      type: 'leave',
      status: 'unread',
      createdAt: new Date().toISOString()
    };
    setNotifications(prev => [adminNotif, ...prev]);
  };

  const handleApproveLeave = (id: string, approverId: string, approverName: string, note: string) => {
    setLeaveRequests(prev => prev.map(req => {
      if (req.id === id) {
        // Trigger automated substitute assignments in local state
        if (req.requiresSubstitute) {
          const newSubs: SubstituteAssignment[] = [
            {
              id: 'SA-' + Math.floor(Math.random() * 10000).toString(),
              originalTeacherId: req.teacherId,
              originalTeacherName: req.teacherName,
              date: req.startDate,
              period: 1,
              className: '5A',
              subject: 'Toán học',
              status: 'pending',
              createdAt: new Date().toISOString()
            },
            {
              id: 'SA-' + Math.floor(Math.random() * 10000).toString(),
              originalTeacherId: req.teacherId,
              originalTeacherName: req.teacherName,
              date: req.startDate,
              period: 2,
              className: '5A',
              subject: 'Tiếng Việt',
              status: 'pending',
              createdAt: new Date().toISOString()
            }
          ];
          setSubstitutes(prevSubs => [...newSubs, ...prevSubs]);
        }

        // Notify the teacher
        const userNotif: Notification = {
          id: 'N' + Math.floor(Math.random() * 10000).toString(),
          senderId: approverId,
          senderName: approverName,
          receiverId: req.teacherId,
          title: `Đơn xin nghỉ phép đã được PHÊ DUYỆT`,
          content: `Ý kiến BGH: ${note}. Lịch dạy thay đã được bổ sung vào hệ thống tự động.`,
          type: 'leave',
          status: 'unread',
          createdAt: new Date().toISOString()
        };
        setNotifications(prevNotifs => [userNotif, ...prevNotifs]);

        return { ...req, status: 'approved', approverId, approverName, responseNote: note };
      }
      return req;
    }));
  };

  const handleRejectLeave = (id: string, approverId: string, approverName: string, reason: string) => {
    setLeaveRequests(prev => prev.map(req => {
      if (req.id === id) {
        // Notify the teacher
        const userNotif: Notification = {
          id: 'N' + Math.floor(Math.random() * 10000).toString(),
          senderId: approverId,
          senderName: approverName,
          receiverId: req.teacherId,
          title: `Đơn xin nghỉ phép KHÔNG ĐƯỢC PHÊ DUYỆT`,
          content: `Lý do: ${reason}`,
          type: 'leave',
          status: 'unread',
          createdAt: new Date().toISOString()
        };
        setNotifications(prevNotifs => [userNotif, ...prevNotifs]);

        return { ...req, status: 'rejected', approverId, approverName, responseNote: reason };
      }
      return req;
    }));
  };

  // Substitute assignment management
  const handleAddSubstituteAssignment = (assignment: SubstituteAssignment) => {
    setSubstitutes(prev => {
      const exists = prev.some(s => s.id === assignment.id);
      if (exists) {
        return prev.map(s => s.id === assignment.id ? assignment : s);
      }
      return [assignment, ...prev];
    });

    // Notify the substitute teacher
    if (assignment.substituteTeacherId) {
      const teacherNotif: Notification = {
        id: 'N' + Math.floor(Math.random() * 10000).toString(),
        senderId: 'SYSTEM',
        senderName: 'Hệ thống tự động',
        receiverId: assignment.substituteTeacherId,
        title: `Yêu cầu NHẬN LỊCH DẠY THAY mới`,
        content: `Thầy/cô được phân công dạy thế giáo viên ${assignment.originalTeacherName} tại lớp ${assignment.className} - Tiết ${assignment.period} vào ngày ${assignment.date}. Vui lòng nhấn Xác nhận nhận lịch.`,
        type: 'substitute',
        status: 'unread',
        createdAt: new Date().toISOString()
      };
      setNotifications(prev => [teacherNotif, ...prev]);
    }
  };

  const handleConfirmSubstitute = (id: string) => {
    setSubstitutes(prev => prev.map(s => {
      if (s.id === id) {
        // Notify Admin/BGH that teacher confirmed
        const adminNotif: Notification = {
          id: 'N' + Math.floor(Math.random() * 10000).toString(),
          senderId: currentUser?.id || 'SYSTEM',
          senderName: currentUser?.fullName || 'Giáo viên',
          receiverRole: 'admin',
          title: `Lịch dạy thay thế đã được XÁC NHẬN`,
          content: `Giáo viên ${s.substituteTeacherName} đã bấm xác nhận dạy thay thế cho ${s.originalTeacherName} lớp ${s.className}, Tiết ${s.period} ngày ${s.date}.`,
          type: 'substitute',
          status: 'unread',
          createdAt: new Date().toISOString()
        };
        setNotifications(prevNotifs => [adminNotif, ...prevNotifs]);

        return { ...s, status: 'confirmed' };
      }
      return s;
    }));
  };

  // Academics, meetings, files
  const handleAddWeeklyPlan = (plan: WeeklyPlan) => {
    setWeeklyPlans(prev => [plan, ...prev]);
  };

  const handleAddMeeting = (meeting: Meeting) => {
    setMeetings(prev => [meeting, ...prev]);
    // Notify all staff
    addSystemNotification(
      'Lịch họp hội đồng mới được lên',
      `Buổi họp: ${meeting.title} diễn ra lúc ${meeting.dateTime} tại ${meeting.location}. Kính mong thầy cô tham dự đầy đủ.`
    );
  };

  const handleUpdateMeeting = (id: string, updatedFields: Partial<Meeting>) => {
    setMeetings(prev => prev.map(m => m.id === id ? { ...m, ...updatedFields } : m));
  };

  const handleAddProfessionalFile = (file: ProfessionalFile) => {
    setProfessionalFiles(prev => [...prev, file]);
  };

  const handleApproveProfessionalFile = (id: string, note: string) => {
    setProfessionalFiles(prev => prev.map(f => f.id === id ? { ...f, status: 'approved', approverNote: note } : f));
  };

  const handleAddObservation = (obs: Observation) => {
    setObservations(prev => [obs, ...prev]);
    // Notify the target teacher
    const teacherNotif: Notification = {
      id: 'N' + Math.floor(Math.random() * 10000).toString(),
      senderId: obs.observerId,
      senderName: obs.observerName,
      receiverId: obs.teacherId,
      title: `Nhận xét DỰ GIỜ mới từ ${obs.observerName}`,
      content: `Tiết dạy: ${obs.lessonName} đã được đánh giá xếp loại: ${obs.rating} (${obs.totalScore} điểm). Click xem chi tiết góp ý.`,
      type: 'general',
      status: 'unread',
      createdAt: new Date().toISOString()
    };
    setNotifications(prev => [teacherNotif, ...prev]);
  };

  const handleAddInspection = (ins: Inspection) => {
    setInspections(prev => [ins, ...prev]);
  };

  const handleAddEmulation = (emu: Emulation) => {
    setEmulation(prev => [emu, ...prev]);
  };

  // Administrative
  const handleAddDocument = (doc: Document) => {
    setDocuments(prev => [doc, ...prev]);
  };

  const handleAddRuleTask = (task: Task) => {
    setTasks(prev => [task, ...prev]);
    // Notify assignee
    const taskNotif: Notification = {
      id: 'N' + Math.floor(Math.random() * 10000).toString(),
      senderId: 'SYSTEM',
      senderName: task.creatorName,
      receiverId: task.assignedToId,
      title: `Bạn được GIAO NHIỆM VỤ mới: ${task.title}`,
      content: `Nội dung: ${task.description}. Hạn chót: ${task.deadline}. Vui lòng phản hồi tiến độ kịp thời.`,
      type: 'task',
      status: 'unread',
      createdAt: new Date().toISOString()
    };
    setNotifications(prev => [taskNotif, ...prev]);
  };

  const handleUpdateTask = (id: string, updatedFields: Partial<Task>) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, ...updatedFields } : t));
  };

  const handleUpdateSettings = (newSettings: SchoolSettings) => {
    setSettings(newSettings);
    localStorage.setItem('school_management_settings', JSON.stringify(newSettings));

    // Sync principalName with the admin/U01 user and T01 teacher
    if (newSettings.principalName) {
      setUsers(prev => prev.map(u => {
        if (u.id === 'U01' || u.role === 'admin') {
          return { ...u, fullName: newSettings.principalName };
        }
        return u;
      }));
      setTeachers(prev => prev.map(t => {
        if (t.id === 'T01' || t.position === 'Hiệu trưởng') {
          return { ...t, fullName: newSettings.principalName };
        }
        return t;
      }));
    }
  };

  const handleViewTeacherStats = (teacherName: string) => {
    const foundUser = users.find(u => u.fullName.toLowerCase() === teacherName.toLowerCase());
    if (foundUser) {
      setSelectedReportsUserId(foundUser.id);
    }
    setActiveModule('reports');
  };

  // Logistics
  const handleAddAssetBorrow = (id: string, borrowerId: string, borrowerName: string, date: string) => {
    setAssets(prev => prev.map(a => a.id === id ? {
      ...a,
      status: 'borrowed',
      borrowerName,
      borrowDate: date
    } : a));
  };

  const handleReturnAsset = (id: string) => {
    setAssets(prev => prev.map(a => a.id === id ? {
      ...a,
      status: 'good',
      borrowerName: undefined,
      borrowDate: undefined
    } : a));
  };

  const handleAddBookBorrow = (id: string, borrowerName: string, date: string) => {
    setBooks(prev => prev.map(b => b.id === id ? {
      ...b,
      status: 'borrowed',
      borrowerName,
      borrowDate: date
    } : b));
  };

  const handleReturnBook = (id: string) => {
    setBooks(prev => prev.map(b => b.id === id ? {
      ...b,
      status: 'available',
      borrowerName: undefined,
      borrowDate: undefined
    } : b));
  };

  const handleUpdateStudentGrade = (id: string, math: number, vietnamese: number, conduct: string) => {
    setStudents(prev => prev.map(s => s.id === id ? {
      ...s,
      scoreMath: math,
      scoreVietnamese: vietnamese,
      conduct
    } : s));
  };

  const handleAddHealthRecord = (record: HealthRecord) => {
    setHealthRecords(prev => [record, ...prev]);
  };

  // Notifications Inbox status handling
  const handleMarkAsRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, status: 'read' } : n));
  };

  const handleDeleteNotification = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  // Render correct workspace module
  const renderContent = () => {
    switch (activeModule) {
      case 'dashboard':
        return (
          <Dashboard
            currentUser={activeUser!}
            settings={settings}
            users={users}
            teachers={teachers}
            leaveRequests={leaveRequests}
            substitutes={substitutes}
            documents={documents}
            tasks={tasks}
            meetings={meetings}
            notifications={notifications}
            assets={assets}
            students={students}
            onNavigate={(mod) => setActiveModule(mod)}
          />
        );
      case 'accounts':
        return (
          <Accounts
            users={users}
            onAddUser={handleAddUser}
            onUpdateUser={handleUpdateUser}
            onDeleteUser={handleDeleteUser}
          />
        );
      case 'teachers':
        return (
          <Teachers
            currentUser={activeUser!}
            teachers={teachers}
            certificates={certificates}
            onAddTeacher={handleAddTeacher}
            onUpdateTeacher={handleUpdateTeacher}
            onDeleteTeacher={handleDeleteTeacher}
            onAddCertificate={handleAddCertificate}
            onDeleteCertificate={handleDeleteCertificate}
            onViewStats={handleViewTeacherStats}
          />
        );
      case 'leave':
        return (
          <LeaveAndSubstitute
            currentUser={activeUser!}
            users={users}
            leaveRequests={leaveRequests}
            substitutes={substitutes}
            onAddLeaveRequest={handleAddLeaveRequest}
            onApproveLeave={handleApproveLeave}
            onRejectLeave={handleRejectLeave}
            onAddSubstituteAssignment={handleAddSubstituteAssignment}
            onConfirmSubstitute={handleConfirmSubstitute}
          />
        );
      case 'academics':
        return (
          <Academics
            currentUser={activeUser!}
            users={users}
            timetable={timetable}
            weeklyPlans={weeklyPlans}
            meetings={meetings}
            professionalFiles={professionalFiles}
            observations={observations}
            inspections={inspections}
            emulation={emulation}
            onAddWeeklyPlan={handleAddWeeklyPlan}
            onAddMeeting={handleAddMeeting}
            onUpdateMeeting={handleUpdateMeeting}
            onAddProfessionalFile={handleAddProfessionalFile}
            onApproveProfessionalFile={handleApproveProfessionalFile}
            onAddObservation={handleAddObservation}
            onAddInspection={handleAddInspection}
            onAddEmulation={handleAddEmulation}
          />
        );
      case 'reports':
        return (
          <StatsReports
            currentUser={activeUser!}
            settings={settings}
            users={users}
            leaveRequests={leaveRequests}
            tasks={tasks}
            meetings={meetings}
            observations={observations}
            emulation={emulation}
            professionalFiles={professionalFiles}
            selectedUserId={selectedReportsUserId || activeUser!.id}
            onSelectUserId={setSelectedReportsUserId}
          />
        );
      case 'adminwork':
        return (
          <AdminWork
            currentUser={activeUser!}
            users={users}
            documents={documents}
            tasks={tasks}
            settings={settings}
            assets={assets}
            students={students}
            leaveRequests={leaveRequests}
            onAddDocument={handleAddDocument}
            onAddRuleTask={handleAddRuleTask}
            onUpdateTask={handleUpdateTask}
            onUpdateSettings={handleUpdateSettings}
          />
        );
      case 'logistics':
        return (
          <LogisticsAndStudents
            currentUser={activeUser!}
            users={users}
            assets={assets}
            books={books}
            students={students}
            healthRecords={healthRecords}
            onAddAssetBorrow={handleAddAssetBorrow}
            onReturnAsset={handleReturnAsset}
            onAddBookBorrow={handleAddBookBorrow}
            onReturnBook={handleReturnBook}
            onUpdateStudentGrade={handleUpdateStudentGrade}
            onAddHealthRecord={handleAddHealthRecord}
          />
        );
      case 'ai':
        return <AIAssistant />;
      case 'notifs':
        return (
          <NotificationsInbox
            currentUser={activeUser!}
            users={users}
            notifications={notifications}
            onAddNotification={(n) => setNotifications(prev => [n, ...prev])}
            onMarkAsRead={handleMarkAsRead}
            onDeleteNotification={handleDeleteNotification}
          />
        );
      case 'export':
        return (
          <AppsScriptExport 
            users={users}
            setUsers={setUsers}
            teachers={teachers}
            setTeachers={setTeachers}
            certificates={certificates}
            setCertificates={setCertificates}
            leaveRequests={leaveRequests}
            setLeaveRequests={setLeaveRequests}
            substitutes={substitutes}
            setSubstitutes={setSubstitutes}
            documents={documents}
            setDocuments={setDocuments}
            tasks={tasks}
            setTasks={setTasks}
            weeklyPlans={weeklyPlans}
            setWeeklyPlans={setWeeklyPlans}
            meetings={meetings}
            setMeetings={setMeetings}
            notifications={notifications}
            setNotifications={setNotifications}
            professionalFiles={professionalFiles}
            setProfessionalFiles={setProfessionalFiles}
            observations={observations}
            setObservations={setObservations}
            inspections={inspections}
            setInspections={setInspections}
            emulation={emulation}
            setEmulation={setEmulation}
            assets={assets}
            setAssets={setAssets}
            books={books}
            setBooks={setBooks}
            students={students}
            setStudents={setStudents}
            healthRecords={healthRecords}
            setHealthRecords={setHealthRecords}
            settings={settings}
            setSettings={setSettings}
          />
        );
      default:
        return <div className="text-center py-20 text-gray-400">Đang phát triển chức năng...</div>;
    }
  };

  // Main Return Gate
  if (!activeUser) {
    return (
      <Login 
        users={users} 
        onLogin={handleLogin} 
        schoolName={settings.schoolName}
        academicYear={settings.academicYear}
        principalName={settings.principalName}
        onUpdateSettings={handleUpdateSettings}
      />
    );
  }

  return (
    <AppLayout
      currentUser={activeUser}
      settings={settings}
      notifications={notifications}
      activeModule={activeModule}
      setActiveModule={setActiveModule}
      onLogout={handleLogout}
      onUpdateSettings={handleUpdateSettings}
    >
      {renderContent()}
    </AppLayout>
  );
}
