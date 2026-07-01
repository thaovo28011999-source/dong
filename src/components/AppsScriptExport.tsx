import React, { useState, useEffect } from 'react';
import { 
  Copy, Check, FileCode, Database, CheckCircle2, ChevronRight, 
  Download, Settings, RefreshCw, AlertCircle, Link, Key, Info, 
  HelpCircle, Activity, Globe, ArrowUpRight, ArrowDownLeft
} from 'lucide-react';
import { 
  User, TeacherProfile, Certificate, LeaveRequest, SubstituteAssignment, 
  Document, Task, WeeklyPlan, Meeting, Notification, ProfessionalFile, 
  Observation, Inspection, Emulation, Asset, Book, Student, HealthRecord, 
  SchoolSettings 
} from '../types';

interface AppsScriptExportProps {
  users: User[];
  setUsers: React.Dispatch<React.SetStateAction<User[]>>;
  teachers: TeacherProfile[];
  setTeachers: React.Dispatch<React.SetStateAction<TeacherProfile[]>>;
  certificates: Certificate[];
  setCertificates: React.Dispatch<React.SetStateAction<Certificate[]>>;
  leaveRequests: LeaveRequest[];
  setLeaveRequests: React.Dispatch<React.SetStateAction<LeaveRequest[]>>;
  substitutes: SubstituteAssignment[];
  setSubstitutes: React.Dispatch<React.SetStateAction<SubstituteAssignment[]>>;
  documents: Document[];
  setDocuments: React.Dispatch<React.SetStateAction<Document[]>>;
  tasks: Task[];
  setTasks: React.Dispatch<React.SetStateAction<Task[]>>;
  weeklyPlans: WeeklyPlan[];
  setWeeklyPlans: React.Dispatch<React.SetStateAction<WeeklyPlan[]>>;
  meetings: Meeting[];
  setMeetings: React.Dispatch<React.SetStateAction<Meeting[]>>;
  notifications: Notification[];
  setNotifications: React.Dispatch<React.SetStateAction<Notification[]>>;
  professionalFiles: ProfessionalFile[];
  setProfessionalFiles: React.Dispatch<React.SetStateAction<ProfessionalFile[]>>;
  observations: Observation[];
  setObservations: React.Dispatch<React.SetStateAction<Observation[]>>;
  inspections: Inspection[];
  setInspections: React.Dispatch<React.SetStateAction<Inspection[]>>;
  emulation: Emulation[];
  setEmulation: React.Dispatch<React.SetStateAction<Emulation[]>>;
  assets: Asset[];
  setAssets: React.Dispatch<React.SetStateAction<Asset[]>>;
  books: Book[];
  setBooks: React.Dispatch<React.SetStateAction<Book[]>>;
  students: Student[];
  setStudents: React.Dispatch<React.SetStateAction<Student[]>>;
  healthRecords: HealthRecord[];
  setHealthRecords: React.Dispatch<React.SetStateAction<HealthRecord[]>>;
  settings: SchoolSettings;
  setSettings: React.Dispatch<React.SetStateAction<SchoolSettings>>;
}

interface SyncLog {
  id: string;
  type: 'test' | 'export' | 'import';
  status: 'success' | 'failed';
  message: string;
  timestamp: string;
}

export default function AppsScriptExport({
  users, setUsers,
  teachers, setTeachers,
  certificates, setCertificates,
  leaveRequests, setLeaveRequests,
  substitutes, setSubstitutes,
  documents, setDocuments,
  tasks, setTasks,
  weeklyPlans, setWeeklyPlans,
  meetings, setMeetings,
  notifications, setNotifications,
  professionalFiles, setProfessionalFiles,
  observations, setObservations,
  inspections, setInspections,
  emulation, setEmulation,
  assets, setAssets,
  books, setBooks,
  students, setStudents,
  healthRecords, setHealthRecords,
  settings, setSettings
}: AppsScriptExportProps) {
  
  const [activeTab, setActiveTab] = useState<'sync' | 'code'>('sync');
  const [copiedSection, setCopiedSection] = useState<string | null>(null);
  
  // URL configurations
  const [webAppUrl, setWebAppUrl] = useState<string>(() => {
    return localStorage.getItem('google_sheets_web_app_url') || '';
  });
  
  // Status states
  const [isTesting, setIsTesting] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);
  const [testStatus, setTestStatus] = useState<{ success?: boolean; message: string; sheetName?: string } | null>(null);
  const [syncStatus, setSyncStatus] = useState<{ success?: boolean; message: string } | null>(null);
  
  // Sync history logs
  const [syncLogs, setSyncLogs] = useState<SyncLog[]>(() => {
    try {
      const saved = localStorage.getItem('google_sheets_sync_logs');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });

  // Save URL and Logs on changes
  const saveUrl = (url: string) => {
    setWebAppUrl(url);
    localStorage.setItem('google_sheets_web_app_url', url);
  };

  const addLog = (type: 'test' | 'export' | 'import', status: 'success' | 'failed', message: string) => {
    const newLog: SyncLog = {
      id: 'L' + Date.now(),
      type,
      status,
      message,
      timestamp: new Date().toLocaleString('vi-VN')
    };
    const nextLogs = [newLog, ...syncLogs].slice(0, 30); // keep last 30 logs
    setSyncLogs(nextLogs);
    localStorage.setItem('google_sheets_sync_logs', JSON.stringify(nextLogs));
  };

  const clearLogs = () => {
    setSyncLogs([]);
    localStorage.removeItem('google_sheets_sync_logs');
  };

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedSection(label);
    setTimeout(() => setCopiedSection(null), 2500);
  };

  // Google sheets simple fetch helper
  const executeSheetsApi = async (url: string, action: string, dataToSend?: any) => {
    const payload = {
      action,
      data: dataToSend
    };
    
    const res = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'text/plain;charset=utf-8' // Crucial to bypass CORS preflight checks in Google Apps Script
      },
      body: JSON.stringify(payload)
    });

    if (!res.ok) {
      throw new Error(`Máy chủ Google Sheets phản hồi lỗi: ${res.status}`);
    }

    const json = await res.json();
    return json;
  };

  // 1. Connection Test Handler
  const handleTestConnection = async () => {
    if (!webAppUrl.trim()) {
      setTestStatus({ success: false, message: 'Vui lòng nhập đường dẫn Web App URL trước khi kết nối!' });
      return;
    }
    
    setIsTesting(true);
    setTestStatus(null);
    try {
      const result = await executeSheetsApi(webAppUrl.trim(), 'test');
      if (result && result.success) {
        setTestStatus({
          success: true,
          message: result.message || 'Kết nối thành công!',
          sheetName: result.spreadsheetName || 'Spreadsheet không tên'
        });
        addLog('test', 'success', `Kết nối thành công tới bảng tính: "${result.spreadsheetName}"`);
      } else {
        setTestStatus({
          success: false,
          message: result?.message || 'Không thể liên kết với bảng tính Google Sheets. Vui lòng kiểm tra cấu hình mã Apps Script!'
        });
        addLog('test', 'failed', `Lỗi kết nối: ${result?.message || 'Phản hồi thất bại'}`);
      }
    } catch (error: any) {
      console.error(error);
      setTestStatus({
        success: false,
        message: `Lỗi kết nối: ${error?.message || 'Không tìm thấy máy chủ.'}. Hãy chắc chắn rằng bạn đã triển khai ứng dụng web là "Bất kỳ ai" (Anyone) trong cấu hình của Apps Script.`
      });
      addLog('test', 'failed', `Lỗi kết nối: ${error?.message || 'Không tìm thấy máy chủ.'}`);
    } finally {
      setIsTesting(false);
    }
  };

  // 2. Export Data Handler
  const handleExportData = async () => {
    if (!webAppUrl.trim()) {
      setSyncStatus({ success: false, message: 'Vui lòng nhập đường dẫn Web App URL trước!' });
      return;
    }

    if (!confirm('Bạn có chắc chắn muốn tải toàn bộ dữ liệu hiện tại trên ứng dụng web này ghi đè lên tất cả các Sheets trong Google Drive không?')) {
      return;
    }

    setIsSyncing(true);
    setSyncStatus(null);

    // Consolidate full React local database
    const fullDatabasePayload = {
      Settings: [
        {
          schoolName: settings.schoolName || '',
          principalName: settings.principalName || '',
          academicYear: settings.academicYear || ''
        }
      ],
      Users: users,
      Teachers: teachers,
      Certificates: certificates,
      LeaveRequests: leaveRequests,
      SubstituteAssignments: substitutes,
      Documents: documents,
      Tasks: tasks,
      WeeklyPlans: weeklyPlans,
      Meetings: meetings,
      Notifications: notifications,
      ProfessionalFiles: professionalFiles,
      Observations: observations,
      Inspections: inspections,
      Emulation: emulation,
      Assets: assets,
      BorrowRequests: [], // compatible with structure
      Rooms: [],
      Students: students
    };

    try {
      const response = await executeSheetsApi(webAppUrl.trim(), 'syncAll', fullDatabasePayload);
      if (response && response.success) {
        setSyncStatus({
          success: true,
          message: response.message || 'Đồng bộ dữ liệu từ Web App lên Google Sheets thành công!'
        });
        addLog('export', 'success', 'Đồng bộ xuất bản (Export) thành công ghi đè toàn bộ dữ liệu lên Google Sheets.');
      } else {
        setSyncStatus({
          success: false,
          message: response?.message || 'Đồng bộ không thành công. Google Sheets trả về lỗi.'
        });
        addLog('export', 'failed', `Đồng bộ xuất bản thất bại: ${response?.message || 'Lỗi không xác định'}`);
      }
    } catch (err: any) {
      console.error(err);
      setSyncStatus({
        success: false,
        message: `Lỗi đồng bộ xuất bản: ${err?.message || 'Không thể liên lạc.'}`
      });
      addLog('export', 'failed', `Lỗi xuất bản: ${err?.message || 'Lỗi kết nối mạng.'}`);
    } finally {
      setIsSyncing(false);
    }
  };

  // 3. Import Data Handler
  const handleImportData = async () => {
    if (!webAppUrl.trim()) {
      setSyncStatus({ success: false, message: 'Vui lòng cấu hình Web App URL trước!' });
      return;
    }

    if (!confirm('Hành động này sẽ tải toàn bộ dữ liệu từ Google Sheets về và GHI ĐÈ LÊN tất cả thông tin hiện tại trên trình duyệt này. Bạn có chắc muốn tiếp tục?')) {
      return;
    }

    setIsSyncing(true);
    setSyncStatus(null);

    try {
      const response = await executeSheetsApi(webAppUrl.trim(), 'fetchAll');
      if (response && response.success && response.data) {
        const d = response.data;
        
        // Settings Sync
        if (d.Settings && d.Settings.length > 0) {
          const sRow = d.Settings[0];
          setSettings({
            schoolName: sRow.schoolName || settings.schoolName,
            principalName: sRow.principalName || settings.principalName,
            academicYear: sRow.academicYear || settings.academicYear
          });
        }
        
        // States Sync
        if (Array.isArray(d.Users)) setUsers(d.Users);
        if (Array.isArray(d.Teachers)) setTeachers(d.Teachers);
        if (Array.isArray(d.Certificates)) setCertificates(d.Certificates);
        if (Array.isArray(d.LeaveRequests)) setLeaveRequests(d.LeaveRequests);
        if (Array.isArray(d.SubstituteAssignments)) setSubstitutes(d.SubstituteAssignments);
        if (Array.isArray(d.Documents)) setDocuments(d.Documents);
        if (Array.isArray(d.Tasks)) setTasks(d.Tasks);
        if (Array.isArray(d.WeeklyPlans)) setWeeklyPlans(d.WeeklyPlans);
        if (Array.isArray(d.Meetings)) setMeetings(d.Meetings);
        if (Array.isArray(d.Notifications)) setNotifications(d.Notifications);
        if (Array.isArray(d.ProfessionalFiles)) setProfessionalFiles(d.ProfessionalFiles);
        if (Array.isArray(d.Observations)) setObservations(d.Observations);
        if (Array.isArray(d.Inspections)) setInspections(d.Inspections);
        if (Array.isArray(d.Emulation)) setEmulation(d.Emulation);
        if (Array.isArray(d.Assets)) setAssets(d.Assets);
        if (Array.isArray(d.Students)) setStudents(d.Students);

        setSyncStatus({
          success: true,
          message: 'Tải dữ liệu từ Google Sheets về ứng dụng web và cập nhật cục bộ thành công!'
        });
        addLog('import', 'success', 'Tải và nạp dữ liệu (Import) thành công đồng bộ từ Google Sheets về cục bộ.');
      } else {
        setSyncStatus({
          success: false,
          message: response?.message || 'Không thể lấy dữ liệu. Google Sheets không trả về cấu trúc hợp lệ.'
        });
        addLog('import', 'failed', `Nạp dữ liệu thất bại: ${response?.message || 'Không có dữ liệu hợp lệ'}`);
      }
    } catch (err: any) {
      console.error(err);
      setSyncStatus({
        success: false,
        message: `Lỗi nạp dữ liệu: ${err?.message || 'Mạng hoặc phân quyền lỗi.'}`
      });
      addLog('import', 'failed', `Lỗi nạp dữ liệu: ${err?.message || 'Lỗi kết nối mạng.'}`);
    } finally {
      setIsSyncing(false);
    }
  };

  const codeGsContent = `/**
 * ==============================================================================
 * HỆ THỐNG QUẢN LÝ ĐIỀU HÀNH TRƯỜNG TIỂU HỌC - BACKEND GOOGLE APPS SCRIPT
 * ==============================================================================
 * Hướng dẫn triển khai:
 * 1. Tạo mới 1 file Google Sheets (Trang tính).
 * 2. Vào Tiện ích mở rộng (Extensions) -> Apps Script.
 * 3. Copy toàn bộ code file này dán vào Code.gs.
 * 4. Bấm Chạy hàm 'setupDatabase' lần đầu tiên để tự tạo tất cả Sheet và nạp tài khoản mẫu.
 * 5. Bấm Triển khai (Deploy) -> Tùy chọn Triển khai mới -> Web App.
 *    - Cấu hình: Quyền truy cập: "Bất kỳ ai" (Anyone).
 *    - Thực thi dưới tên: "Tôi" (Me).
 * ==============================================================================
 */

function doGet(e) {
  if (e && e.parameter && e.parameter.action) {
    return handleApiRequest(e);
  }
  return HtmlService.createHtmlOutput("<h3>Hệ thống API kết nối Google Sheets đang hoạt động tốt.</h3><p>Vui lòng kết nối qua ứng dụng chính bằng phương thức POST.</p>");
}

function doPost(e) {
  return handleApiRequest(e);
}

/**
 * Xử lý yêu cầu API tập trung để hỗ trợ CORS tốt nhất
 */
function handleApiRequest(e) {
  var output = ContentService.createTextOutput();
  // Thiết lập header CORS
  output.setMimeType(ContentService.MimeType.JSON);
  
  try {
    var params = {};
    if (e && e.postData && e.postData.contents) {
      try {
        params = JSON.parse(e.postData.contents);
      } catch (err) {
        // Có thể là URL-encoded hoặc text thông thường
      }
    }
    
    // Ưu tiên tham số trong body JSON, sau đó đến query parameters
    var action = params.action || (e && e.parameter && e.parameter.action);
    var data = params.data;
    var sheetName = params.sheetName;
    var id = params.id;
    
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    
    if (action === "test") {
      return ContentService.createTextOutput(JSON.stringify({
        success: true,
        message: "Kết nối thành công tới Google Sheets!",
        spreadsheetUrl: ss.getUrl(),
        spreadsheetName: ss.getName(),
        timestamp: new Date().toLocaleString("vi-VN")
      })).setMimeType(ContentService.MimeType.JSON);
    }
    
    // Tải toàn bộ dữ liệu từ Google Sheets về App
    if (action === "fetchAll") {
      var dbData = {};
      var sheetNames = [
        "Settings", "Users", "Teachers", "Certificates", "LeaveRequests", 
        "SubstituteAssignments", "Timetable", "Documents", "Tasks", "WeeklyPlans", 
        "Meetings", "Notifications", "ProfessionalFiles", "Observations", 
        "Inspections", "Emulation", "Assets", "BorrowRequests", "Rooms", "Students"
      ];
      
      sheetNames.forEach(function(name) {
        dbData[name] = getAllData(name);
      });
      
      return ContentService.createTextOutput(JSON.stringify({
        success: true,
        data: dbData,
        timestamp: new Date().toLocaleString("vi-VN")
      })).setMimeType(ContentService.MimeType.JSON);
    }
    
    // Đồng bộ toàn bộ dữ liệu từ App lên Google Sheets (Ghi đè)
    if (action === "syncAll") {
      if (!data) {
        return ContentService.createTextOutput(JSON.stringify({
          success: false,
          message: "Thiếu dữ liệu để đồng bộ!"
        })).setMimeType(ContentService.MimeType.JSON);
      }
      
      for (var name in data) {
        var sheet = ss.getSheetByName(name);
        if (!sheet) {
          sheet = ss.insertSheet(name);
        }
        sheet.clear();
        
        var rowsData = data[name];
        if (rowsData && rowsData.length > 0) {
          var headers = Object.keys(rowsData[0]);
          var values = [headers];
          
          rowsData.forEach(function(item) {
            var row = [];
            headers.forEach(function(header) {
              var val = item[header];
              if (val === null || val === undefined) {
                row.push("");
              } else if (typeof val === "object") {
                row.push(JSON.stringify(val));
              } else {
                row.push(val);
              }
            });
            values.push(row);
          });
          
          sheet.getRange(1, 1, values.length, values[0].length).setValues(values);
        } else {
          // Ghi tiêu đề mặc định nếu sheet rỗng
          sheet.getRange(1, 1).setValue("id");
        }
      }
      
      return ContentService.createTextOutput(JSON.stringify({
        success: true,
        message: "Đồng bộ dữ liệu lên Google Sheets thành công!",
        timestamp: new Date().toLocaleString("vi-VN")
      })).setMimeType(ContentService.MimeType.JSON);
    }
    
    // CRUD đơn lẻ
    if (action === "addRecord") {
      var added = addRecord(sheetName, data);
      return ContentService.createTextOutput(JSON.stringify({ success: added }))
        .setMimeType(ContentService.MimeType.JSON);
    }
    
    if (action === "updateRecord") {
      var updated = updateRecord(sheetName, id, data);
      return ContentService.createTextOutput(JSON.stringify({ success: updated }))
        .setMimeType(ContentService.MimeType.JSON);
    }
    
    if (action === "deleteRecord") {
      var deleted = deleteRecord(sheetName, id);
      return ContentService.createTextOutput(JSON.stringify({ success: deleted }))
        .setMimeType(ContentService.MimeType.JSON);
    }
    
    return ContentService.createTextOutput(JSON.stringify({
      success: false,
      message: "Yêu cầu '" + action + "' không được hỗ trợ hoặc sai cú pháp."
    })).setMimeType(ContentService.MimeType.JSON);
    
  } catch(err) {
    return ContentService.createTextOutput(JSON.stringify({
      success: false,
      message: "Lỗi Backend Apps Script: " + err.toString()
    })).setMimeType(ContentService.MimeType.JSON);
  }
}

/**
 * Tự động tạo cấu trúc và dữ liệu mẫu ban đầu trong Google Sheets
 */
function setupDatabase() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheets = {
    "Settings": [["schoolName", "principalName", "academicYear"], ["Trường Tiểu học Nguyễn Huệ", "Nguyễn Minh Triết", "2025 - 2026"]],
    "Users": [
      ["id", "username", "password", "fullName", "role", "email", "phone", "department", "status", "createdAt", "lastLogin"],
      ["U01", "admin", "123456", "Nguyễn Minh Triết", "admin", "triet.nm@nguyenhue.edu.vn", "0912345678", "Ban Giám hiệu", "active", "2025-01-01", ""],
      ["U02", "phoht", "123456", "Lê Thị Thu Thủy", "phoht", "thuy.ltt@nguyenhue.edu.vn", "0912987654", "Ban Giám hiệu", "active", "2025-01-02", ""],
      ["U03", "totruong1", "123456", "Trần Quốc Bảo", "totruong", "bao.tq@nguyenhue.edu.vn", "0987654321", "Tổ chuyên môn 4-5", "active", "2025-01-03", ""],
      ["U04", "totruong2", "123456", "Vũ Hoàng My", "totruong", "my.vh@nguyenhue.edu.vn", "0983124567", "Tổ chuyên môn 1-2-3", "active", "2025-01-04", ""],
      ["U05", "giaovien1", "123456", "Phạm Hồng Minh", "giaovien", "minh.ph@nguyenhue.edu.vn", "0901234567", "Tổ chuyên môn 4-5", "active", "2025-01-05", ""],
      ["U15", "vanphong", "123456", "Nguyễn Thị Phương Thảo", "vanphong", "thao.ntp@nguyenhue.edu.vn", "0933445566", "Tổ văn phòng", "active", "2025-01-15", ""],
      ["U16", "thietbi", "123456", "Phan Văn Đức", "thietbi", "duc.pv@nguyenhue.edu.vn", "0944556677", "Tổ thiết bị", "active", "2025-01-16", ""]
    ],
    "Teachers": [
      ["id", "fullName", "gender", "dob", "phone", "email", "address", "position", "department", "degree", "entryDate", "history", "rewards", "discipline", "notes"],
      ["T01", "Nguyễn Minh Triết", "Nam", "1978-05-12", "0912345678", "triet.nm@nguyenhue.edu.vn", "12 Lạc Long Quân, Hà Nội", "Hiệu trưởng", "Ban Giám hiệu", "Thạc sĩ Quản lý Giáo dục", "2000-09-01", "Giáo viên Toán (2000-2010), Hiệu trưởng (2018-nay)", "Chiến sĩ thi đua cấp Tỉnh", "Không", "Lãnh đạo gương mẫu"],
      ["T05", "Phạm Hồng Minh", "Nam", "1990-01-30", "0901234567", "minh.ph@nguyenhue.edu.vn", "56 Nguyễn Trãi, Hà Nội", "Giáo viên 5A", "Tổ chuyên môn 4-5", "Đại học Sư phạm Tiểu học", "2012-09-01", "GV chủ nhiệm nhiều năm", "Giáo viên giỏi cấp Quận", "Không", ""]
    ],
    "Certificates": [
      ["id", "teacherName", "teacherId", "certType", "certName", "issuer", "issueDate", "expiryDate", "status", "notes"],
      ["C01", "Bùi Tuyết Mai", "T06", "Chứng chỉ Tiếng Anh", "IELTS Certificate", "British Council", "2024-05-10", "2026-05-10", "valid", ""]
    ],
    "LeaveRequests": [
      ["id", "teacherId", "teacherName", "type", "typeLabel", "startDate", "endDate", "reason", "evidence", "status", "approverId", "approverName", "responseNote", "createdAt", "requiresSubstitute"],
      ["LR01", "U05", "Phạm Hồng Minh", "full_day", "Nghỉ cả ngày", "2026-07-02", "2026-07-02", "Khám bệnh định kỳ.", "Giấy hẹn khám", "pending", "", "", "", "2026-06-30T10:00:00", "TRUE"]
    ],
    "SubstituteAssignments": [
      ["id", "leaveRequestId", "originalTeacherId", "originalTeacherName", "substituteTeacherId", "substituteTeacherName", "date", "period", "className", "subject", "status", "createdAt"],
      ["SA01", "LR02", "U06", "Bùi Tuyết Mai", "U07", "Lê Minh Quân", "2026-06-29", "4", "5A", "Tiếng Anh", "confirmed", "2026-06-28T15:00:00"]
    ],
    "Timetable": [
      ["id", "className", "dayOfWeek", "period", "subject", "teacherId", "teacherName"],
      ["TT01", "5A", "2", "1", "Toán", "U05", "Phạm Hồng Minh"],
      ["TT02", "5A", "2", "2", "Tiếng Việt", "U05", "Phạm Hồng Minh"]
    ],
    "Documents": [
      ["id", "title", "docNumber", "type", "category", "sender", "receiver", "issueDate", "deadline", "assignedToId", "assignedToName", "status", "fileUrl", "notes"],
      ["D01", "Kế hoạch tuần sinh hoạt công dân hè", "123/KH-PGDĐT", "incoming", "Kế hoạch", "Phòng GDĐT", "Lê Thị Thu Thủy", "2026-06-25", "2026-07-05", "U02", "Lê Thị Thu Thủy", "processing", "", ""]
    ],
    "Tasks": [
      ["id", "title", "description", "assignedToId", "assignedToName", "assignedToRole", "deadline", "status", "evidence", "feedback", "createdAt", "creatorName"],
      ["TA01", "Hoàn thiện học bạ điện tử", "Rà soát học bạ điện tử khối 5", "U03", "Trần Quốc Bảo", "Tổ trưởng Tổ 4-5", "2026-07-05", "processing", "", "", "2026-06-28", "Lê Thị Thu Thủy"]
    ],
    "WeeklyPlans": [
      ["id", "weekNumber", "startDate", "endDate", "content", "senderName", "createdAt"],
      ["W40", "40", "2026-06-29", "2026-07-05", "Kế hoạch chi tiết tuần 40.", "Nguyễn Minh Triết", "2026-06-28"]
    ],
    "Meetings": [
      ["id", "title", "dateTime", "location", "attendees", "agenda", "minutes", "checkedInUsers", "readUsers", "status"],
      ["M01", "Họp Hội đồng Sư phạm cuối tháng 6", "2026-07-02T14:00", "Hội trường tầng 2", "Toàn trường", "Nội dung tổng kết", "", "U01,U02", "U01,U02,U03,U04,U05", "scheduled"]
    ],
    "Notifications": [
      ["id", "senderId", "senderName", "receiverId", "receiverRole", "title", "content", "type", "relatedModule", "relatedId", "status", "createdAt", "readAt"],
      ["N01", "U01", "Nguyễn Minh Triết", "", "all", "Họp Hội đồng sư phạm", "Kính mời họp hội đồng sư phạm", "meeting", "meetings", "M01", "unread", "2026-06-30T11:00:00", ""]
    ],
    "ProfessionalFiles": [
      ["id", "teacherId", "teacherName", "fileName", "type", "typeLabel", "subject", "grade", "uploadedAt", "status", "approverNote", "fileUrl"],
      ["PF01", "U05", "Phạm Hồng Minh", "GiaoAn_T40.pdf", "lesson_plan", "Kế hoạch bài dạy", "Tổng hợp", "Khối 5", "2026-06-28", "approved", "", ""]
    ],
    "Observations": [
      ["id", "observerId", "observerName", "teacherId", "teacherName", "date", "className", "subject", "lessonName", "criteria1Score", "criteria2Score", "criteria3Score", "criteria4Score", "totalScore", "rating", "comments", "createdAt"],
      ["O01", "U02", "Lê Thị Thu Thủy", "U05", "Phạm Hồng Minh", "2026-06-26", "5A", "Toán", "Ôn tập về biểu đồ", "4.5", "4.8", "4.6", "4.7", "18.6", "Tốt", "Bài dạy sinh động, chuẩn bị kỹ.", "2026-06-26T16:30:00"]
    ],
    "Inspections": [
      ["id", "inspectorName", "inspectedTeacherId", "inspectedTeacherName", "date", "content", "evaluation", "rectificationPlan", "status"],
      ["I01", "Lê Thị Thu Thủy", "U08", "Nguyễn Hải Yến", "2026-06-25", "Kiểm tra hồ sơ chủ nhiệm", "Hồ sơ tương đối đầy đủ", "Cập nhật chi tiết theo dõi", "completed"]
    ],
    "Emulation": [
      ["id", "teacherId", "teacherName", "points", "type", "reason", "evidenceDate", "approvedBy"],
      ["E01", "U05", "Phạm Hồng Minh", "10", "plus", "Học sinh đạt giải Trạng Nguyên", "2026-06-20", "Nguyễn Minh Triết"]
    ],
    "Assets": [
      ["id", "code", "name", "category", "status", "statusLabel", "location", "purchaseDate"],
      ["A01", "AS-COMP-01", "Dàn Máy Tính Phòng Tin Học 01", "Máy tính", "good", "Sử dụng tốt", "Phòng máy Tin học", "2024-08-10"]
    ],
    "BorrowRequests": [
      ["id", "teacherId", "teacherName", "assetId", "assetName", "borrowDate", "returnDate", "status", "statusLabel", "approvedBy", "createdAt"],
      ["BR01", "U05", "Phạm Hồng Minh", "A03", "Máy Chiếu Epson", "2026-06-30", "2026-06-30", "approved", "Đang mượn", "Phan Văn Đức", "2026-06-30T07:30:00"]
    ],
    "Rooms": [
      ["id", "name", "type"],
      ["R01", "Thư viện trường", "Thư viện"],
      ["R02", "Phòng Âm nhạc", "Nghệ thuật"]
    ],
    "Students": [
      ["id", "fullName", "className", "dob", "gender", "ethnicity", "specialCircumstance", "status", "notes"],
      ["S001", "Nguyễn Gia Bảo", "5A", "2015-04-10", "Nam", "Kinh", "Không", "đang_học", "Lớp trưởng gương mẫu."]
    ]
  };

  for (var name in sheets) {
    var sheet = ss.getSheetByName(name);
    if (!sheet) {
      sheet = ss.insertSheet(name);
    } else {
      sheet.clear();
    }
    var data = sheets[name];
    sheet.getRange(1, 1, data.length, data[0].length).setValues(data);
  }
  
  return "Khởi tạo dữ liệu thành công!";
}

/**
 * Đọc tất cả các dòng của 1 bảng
 */
function getAllData(sheetName) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(sheetName);
  if (!sheet) return [];
  
  var values = sheet.getDataRange().getValues();
  if (values.length <= 1) return [];
  
  var headers = values[0];
  var result = [];
  
  for (var i = 1; i < values.length; i++) {
    var obj = {};
    for (var j = 0; j < headers.length; j++) {
      var val = values[i][j];
      if (typeof val === "string" && (val.indexOf("[") === 0 || val.indexOf("{") === 0)) {
        try {
          val = JSON.parse(val);
        } catch(e) {
          // Keep as string
        }
      }
      obj[headers[j]] = val;
    }
    result.push(obj);
  }
  return result;
}

/**
 * Thêm một bản ghi mới
 */
function addRecord(sheetName, data) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(sheetName);
  if (!sheet) return false;
  
  var headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
  var row = [];
  
  for (var j = 0; j < headers.length; j++) {
    var val = data[headers[j]] !== undefined ? data[headers[j]] : "";
    if (val && typeof val === "object") {
      val = JSON.stringify(val);
    }
    row.push(val);
  }
  
  sheet.appendRow(row);
  return true;
}

/**
 * Cập nhật bản ghi theo ID
 */
function updateRecord(sheetName, id, data) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(sheetName);
  if (!sheet) return false;
  
  var values = sheet.getDataRange().getValues();
  var headers = values[0];
  var idColIndex = headers.indexOf("id");
  if (idColIndex === -1) return false;
  
  for (var i = 1; i < values.length; i++) {
    if (values[i][idColIndex] == id) {
      for (var key in data) {
        var colIndex = headers.indexOf(key);
        if (colIndex > -1) {
          var val = data[key];
          if (val && typeof val === "object") {
            val = JSON.stringify(val);
          }
          sheet.getRange(i + 1, colIndex + 1).setValue(val);
        }
      }
      return true;
    }
  }
  return false;
}

/**
 * Xóa bản ghi theo ID
 */
function deleteRecord(sheetName, id) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(sheetName);
  if (!sheet) return false;
  
  var values = sheet.getDataRange().getValues();
  var idColIndex = values[0].indexOf("id");
  if (idColIndex === -1) return false;
  
  for (var i = 1; i < values.length; i++) {
    if (values[i][idColIndex] == id) {
      sheet.deleteRow(i + 1);
      return true;
    }
  }
  return false;
}
`;

  return (
    <div className="space-y-6" id="apps-script-export">
      {/* Tab Selectors */}
      <div className="flex border-b border-gray-200" id="apps-script-tabs">
        <button
          onClick={() => setActiveTab('sync')}
          className={`flex items-center gap-2 px-5 py-3 text-xs font-bold border-b-2 cursor-pointer transition-all ${
            activeTab === 'sync'
              ? 'border-indigo-600 text-indigo-600 bg-indigo-50/20'
              : 'border-transparent text-gray-500 hover:text-gray-900 hover:bg-gray-50'
          }`}
        >
          <Database size={15} /> Dịch Vụ Google Sheets (Kết Nối & Đồng Bộ)
        </button>
        <button
          onClick={() => setActiveTab('code')}
          className={`flex items-center gap-2 px-5 py-3 text-xs font-bold border-b-2 cursor-pointer transition-all ${
            activeTab === 'code'
              ? 'border-indigo-600 text-indigo-600 bg-indigo-50/20'
              : 'border-transparent text-gray-500 hover:text-gray-900 hover:bg-gray-50'
          }`}
        >
          <FileCode size={15} /> Mã Nguồn Code.gs & Hướng Dẫn
        </button>
      </div>

      {activeTab === 'sync' ? (
        <div className="space-y-6" id="sync-tab-content">
          <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
            <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2 mb-2">
              <Globe size={18} className="text-indigo-600 animate-pulse" /> Cấu hình Liên kết Google Sheets Web App
            </h2>
            <p className="text-xs text-gray-500 mb-6">
              Vui lòng dán liên kết URL Web App đã triển khai từ Google Apps Script của bạn vào ô dưới đây để cho phép đồng bộ hóa dữ liệu 2 chiều.
            </p>

            <div className="bg-indigo-50/50 p-5 rounded-xl border border-indigo-100 mb-6">
              <label className="block text-xs font-bold text-indigo-950 mb-2 flex items-center gap-1.5">
                <Link size={14} className="text-indigo-600" /> Đường dẫn Google Web App URL (được sinh ra sau khi Triển khai)
              </label>
              
              <div className="flex flex-col md:flex-row gap-2">
                <div className="relative flex-1">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                    <Key size={14} />
                  </span>
                  <input
                    type="url"
                    value={webAppUrl}
                    onChange={(e) => saveUrl(e.target.value)}
                    placeholder="https://script.google.com/macros/s/AKfycb..._your_app_id.../exec"
                    className="w-full pl-9 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl text-xs font-mono focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  />
                </div>
                
                <button
                  onClick={handleTestConnection}
                  disabled={isTesting || !webAppUrl.trim()}
                  className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-200 disabled:text-gray-400 text-white font-semibold text-xs rounded-xl flex items-center justify-center gap-1.5 transition cursor-pointer"
                >
                  {isTesting ? (
                    <>
                      <RefreshCw size={14} className="animate-spin" /> Đang kiểm tra...
                    </>
                  ) : (
                    <>
                      <CheckCircle2 size={14} /> Kiểm tra kết nối
                    </>
                  )}
                </button>
              </div>

              {testStatus && (
                <div className={`mt-4 p-3.5 rounded-xl text-xs flex items-start gap-2.5 border ${
                  testStatus.success 
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-800' 
                    : 'bg-rose-50 border-rose-200 text-rose-800'
                }`}>
                  {testStatus.success ? (
                    <>
                      <CheckCircle2 size={16} className="text-emerald-600 shrink-0 mt-0.5" />
                      <div>
                        <p className="font-bold">Liên kết thành công!</p>
                        <p className="mt-0.5">Bảng tính đang kết nối: <strong>{testStatus.sheetName}</strong></p>
                        <p className="text-[10px] opacity-80 mt-1">Hệ thống đã sẵn sàng cho hoạt động Xuất và Nhập dữ liệu 2 chiều.</p>
                      </div>
                    </>
                  ) : (
                    <>
                      <AlertCircle size={16} className="text-rose-600 shrink-0 mt-0.5" />
                      <div>
                        <p className="font-bold">Lỗi kết nối!</p>
                        <p className="mt-0.5">{testStatus.message}</p>
                      </div>
                    </>
                  )}
                </div>
              )}
            </div>

            {/* Sync actions block */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
              {/* Export (Push to Sheets) */}
              <div className="border border-gray-100 hover:border-indigo-100 rounded-2xl p-5 bg-gradient-to-br from-white to-slate-50/50 flex flex-col justify-between transition-all duration-200">
                <div>
                  <div className="w-10 h-10 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600 mb-4">
                    <ArrowUpRight size={20} />
                  </div>
                  <h3 className="text-sm font-bold text-gray-900 mb-1">
                    Đồng bộ LÊN Google Sheets (Xuất bản)
                  </h3>
                  <p className="text-xs text-gray-500 leading-relaxed mb-4">
                    Gửi tất cả dữ liệu từ hệ thống cục bộ của bạn lên Google Sheets. Thao tác này sẽ ghi đè các bảng tính trên Drive để khớp với trạng thái hiện tại trên ứng dụng web.
                  </p>
                </div>
                <button
                  onClick={handleExportData}
                  disabled={isSyncing || !webAppUrl.trim()}
                  className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-200 disabled:text-gray-400 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 transition cursor-pointer mt-2"
                >
                  {isSyncing ? (
                    <RefreshCw size={14} className="animate-spin" />
                  ) : (
                    <ArrowUpRight size={14} />
                  )}
                  Tải dữ liệu lên Google Sheets
                </button>
              </div>

              {/* Import (Pull from Sheets) */}
              <div className="border border-gray-100 hover:border-emerald-100 rounded-2xl p-5 bg-gradient-to-br from-white to-slate-50/50 flex flex-col justify-between transition-all duration-200">
                <div>
                  <div className="w-10 h-10 bg-emerald-50 rounded-xl flex items-center justify-center text-emerald-600 mb-4">
                    <ArrowDownLeft size={20} />
                  </div>
                  <h3 className="text-sm font-bold text-gray-900 mb-1">
                    Đồng bộ VỀ ứng dụng Web (Nạp lại)
                  </h3>
                  <p className="text-xs text-gray-500 leading-relaxed mb-4">
                    Tải toàn bộ hồ sơ giáo viên, người dùng, quyết định nghỉ phép, nhiệm vụ từ Google Sheets về ứng dụng web. Thao tác này sẽ ghi đè dữ liệu trên trình duyệt hiện tại.
                  </p>
                </div>
                <button
                  onClick={handleImportData}
                  disabled={isSyncing || !webAppUrl.trim()}
                  className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 disabled:bg-gray-200 disabled:text-gray-400 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 transition cursor-pointer mt-2"
                >
                  {isSyncing ? (
                    <RefreshCw size={14} className="animate-spin" />
                  ) : (
                    <ArrowDownLeft size={14} />
                  )}
                  Tải dữ liệu về ứng dụng Web
                </button>
              </div>
            </div>

            {syncStatus && (
              <div className={`p-4 rounded-xl text-xs mb-6 flex items-start gap-2 border ${
                syncStatus.success 
                  ? 'bg-emerald-50 border-emerald-100 text-emerald-800' 
                  : 'bg-rose-50 border-rose-100 text-rose-800'
              }`}>
                {syncStatus.success ? <CheckCircle2 size={16} className="text-emerald-600 shrink-0 mt-0.5" /> : <AlertCircle size={16} className="text-rose-600 shrink-0 mt-0.5" />}
                <div>
                  <p className="font-bold">{syncStatus.success ? 'Đồng bộ hoàn tất!' : 'Lỗi đồng bộ!'}</p>
                  <p className="mt-0.5">{syncStatus.message}</p>
                </div>
              </div>
            )}

            {/* Data summary being synced */}
            <div className="border-t border-gray-100 pt-5">
              <h4 className="text-xs font-bold text-gray-700 mb-3 flex items-center gap-1.5">
                <Info size={14} className="text-gray-400" /> THỐNG KÊ DANH MỤC ĐỒNG BỘ
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="bg-slate-50 p-3 rounded-xl">
                  <span className="text-[10px] text-gray-400 font-semibold uppercase block">Tài khoản</span>
                  <span className="text-base font-extrabold text-slate-800">{users.length} tài khoản</span>
                </div>
                <div className="bg-slate-50 p-3 rounded-xl">
                  <span className="text-[10px] text-gray-400 font-semibold uppercase block">Hồ sơ giáo viên</span>
                  <span className="text-base font-extrabold text-slate-800">{teachers.length} hồ sơ</span>
                </div>
                <div className="bg-slate-50 p-3 rounded-xl">
                  <span className="text-[10px] text-gray-400 font-semibold uppercase block">Đơn nghỉ phép</span>
                  <span className="text-base font-extrabold text-slate-800">{leaveRequests.length} đơn</span>
                </div>
                <div className="bg-slate-50 p-3 rounded-xl">
                  <span className="text-[10px] text-gray-400 font-semibold uppercase block">Công văn đến/đi</span>
                  <span className="text-base font-extrabold text-slate-800">{documents.length} văn bản</span>
                </div>
              </div>
            </div>
          </div>

          {/* Sync Activity Logs */}
          <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold text-gray-900 flex items-center gap-2">
                <Activity size={16} className="text-gray-500" /> Nhật ký đồng bộ dữ liệu
              </h3>
              {syncLogs.length > 0 && (
                <button
                  onClick={clearLogs}
                  className="text-[10px] text-rose-600 hover:underline font-bold cursor-pointer"
                >
                  Xóa lịch sử nhật ký
                </button>
              )}
            </div>

            {syncLogs.length === 0 ? (
              <div className="text-center py-6 text-xs text-gray-400 italic">
                Chưa có lịch sử đồng bộ hoặc kiểm tra kết nối nào được thực hiện trong phiên làm việc này.
              </div>
            ) : (
              <div className="space-y-2 max-h-60 overflow-y-auto">
                {syncLogs.map((log) => (
                  <div 
                    key={log.id}
                    className="flex items-center justify-between p-3 bg-slate-50 hover:bg-slate-100/80 rounded-xl border border-slate-100 text-xs transition-all"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className={`w-2 h-2 rounded-full ${log.status === 'success' ? 'bg-emerald-500' : 'bg-rose-500'}`} />
                      <div>
                        <span className="font-semibold text-gray-800 block">{log.message}</span>
                        <span className="text-[10px] text-gray-400 font-mono mt-0.5 block">{log.timestamp}</span>
                      </div>
                    </div>
                    <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold uppercase ${
                      log.type === 'test' 
                        ? 'bg-blue-50 text-blue-600' 
                        : log.type === 'export' 
                        ? 'bg-indigo-50 text-indigo-600' 
                        : 'bg-emerald-50 text-emerald-600'
                    }`}>
                      {log.type === 'test' ? 'Kiểm tra' : log.type === 'export' ? 'Xuất' : 'Nhập'}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="space-y-6" id="code-tab-content">
          <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 bg-indigo-50 rounded-xl text-indigo-600">
                <FileCode size={24} id="icon-export-file" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900" id="title-script">
                  Bộ Mã Nguồn Xuất Bản Google Apps Script & Sheets
                </h2>
                <p className="text-sm text-gray-500" id="desc-script">
                  Sao chép mã này để chạy ứng dụng của riêng bạn trên môi trường Google Cloud cá nhân (kết nối trực tiếp với Google Sheets).
                </p>
              </div>
            </div>

            {/* Instructions Block */}
            <div className="bg-amber-50/60 border border-amber-200/80 rounded-xl p-5 mb-6">
              <h3 className="text-sm font-bold text-amber-900 flex items-center gap-2 mb-2" id="title-steps">
                <Database size={16} /> HƯỚNG DẪN 5 BƯỚC TRIỂN KHAI TRÊN GOOGLE SHEETS
              </h3>
              <ul className="space-y-2 text-xs text-amber-950/90 list-none pl-0">
                <li className="flex items-start gap-2">
                  <ChevronRight size={14} className="mt-0.5 text-amber-700 shrink-0" />
                  <span><strong>Bước 1:</strong> Tạo một file <strong>Google Sheets (Trang tính)</strong> mới trong Google Drive của bạn.</span>
                </li>
                <li className="flex items-start gap-2">
                  <ChevronRight size={14} className="mt-0.5 text-amber-700 shrink-0" />
                  <span><strong>Bước 2:</strong> Vào menu <strong>Tiện ích mở rộng (Extensions)</strong> &gt; chọn <strong>Apps Script</strong>.</span>
                </li>
                <li className="flex items-start gap-2">
                  <ChevronRight size={14} className="mt-0.5 text-amber-700 shrink-0" />
                  <span><strong>Bước 3:</strong> Sao chép mã nguồn <strong>Code.gs</strong> bên dưới, xóa hết nội dung cũ trong trình soạn thảo rồi dán vào. Bấm <strong>Lưu</strong>.</span>
                </li>
                <li className="flex items-start gap-2">
                  <ChevronRight size={14} className="mt-0.5 text-amber-700 shrink-0" />
                  <span><strong>Bước 4:</strong> Chọn hàm <strong>setupDatabase</strong> ở menu phía trên và bấm <strong>Chạy (Run)</strong>. Cấp quyền truy cập nếu Google yêu cầu. Kiểm tra Google Sheets của bạn để xem tất cả các sheet dữ liệu đã được tạo tự động với dữ liệu mẫu!</span>
                </li>
                <li className="flex items-start gap-2">
                  <ChevronRight size={14} className="mt-0.5 text-amber-700 shrink-0" />
                  <span><strong>Bước 5:</strong> Bấm <strong>Triển khai (Deploy)</strong> &gt; <strong>Triển khai mới (New Deployment)</strong> &gt; Chọn loại <strong>Ứng dụng web (Web App)</strong>. Cấu hình: <i>Thực thi dưới tên: "Tôi" (Me)</i> và quyền truy cập là <i>"Bất kỳ ai" (Anyone)</i> rồi bấm Triển khai. Copy đường dẫn nhận được để dán vào tab "Dịch Vụ Google Sheets"!</span>
                </li>
              </ul>
            </div>

            {/* Code Blocks Area */}
            <div className="space-y-4">
              <div className="border border-gray-200 rounded-xl overflow-hidden">
                <div className="bg-gray-950 text-gray-200 px-4 py-3 flex items-center justify-between text-xs font-mono border-b border-gray-800">
                  <span className="flex items-center gap-1.5 font-semibold text-gray-300">
                    <FileCode size={14} className="text-indigo-400" /> Code.gs (Backend API & Google Sheets Link)
                  </span>
                  <button
                    onClick={() => handleCopy(codeGsContent, 'codeGs')}
                    className="flex items-center gap-1 px-2.5 py-1 bg-gray-800 hover:bg-gray-700 text-gray-300 hover:text-white rounded transition text-xs font-sans cursor-pointer"
                  >
                    {copiedSection === 'codeGs' ? (
                      <>
                        <Check size={13} className="text-green-400" /> Đã sao chép!
                      </>
                    ) : (
                      <>
                        <Copy size={13} /> Sao chép
                      </>
                    )}
                  </button>
                </div>
                <div className="max-h-[500px] overflow-y-auto bg-gray-900 text-gray-300 p-4 font-mono text-xs leading-relaxed">
                  <pre>{codeGsContent}</pre>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
