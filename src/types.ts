// Definining TypeScript structures for the Primary School Management System

export interface User {
  id: string;
  username: string;
  password?: string;
  fullName: string;
  role: 'admin' | 'phoht' | 'totruong' | 'giaovien' | 'vanphong' | 'thietbi';
  roleLabel: string;
  email: string;
  phone: string;
  department: string;
  status: 'active' | 'locked';
  createdAt: string;
  lastLogin?: string;
}

export interface TeacherProfile {
  id: string;
  fullName: string;
  gender: 'Nam' | 'Nữ';
  dob: string;
  phone: string;
  email: string;
  address: string;
  position: string;
  department: string; // Tổ chuyên môn: Văn phòng, Tổ 1, Tổ 2-3, Tổ 4-5, Ngoại ngữ, v.v.
  degree: string; // Trình độ: Đại học sư phạm, Thạc sĩ quản lý giáo dục, v.v.
  entryDate: string; // Ngày vào ngành
  history: string; // Quá trình công tác
  rewards: string; // Khen thưởng
  discipline: string; // Kỷ luật
  files?: string[];
  notes?: string;
}

export interface Certificate {
  id: string;
  teacherName: string;
  teacherId: string;
  certType: string; // Bằng đại học, Chứng chỉ tin học, IELTS, Chứng chỉ quản lý, v.v.
  certName: string;
  issuer: string;
  issueDate: string;
  expiryDate?: string;
  status: 'valid' | 'expiring' | 'expired';
  fileUrl?: string;
  notes?: string;
}

export interface LeaveRequest {
  id: string;
  teacherId: string;
  teacherName: string;
  type: '1_period' | '1_half_day' | 'full_day' | 'sick_leave' | 'personal_leave';
  typeLabel: string;
  startDate: string;
  endDate: string;
  reason: string;
  evidence?: string;
  status: 'pending' | 'approved' | 'rejected' | 'supplement';
  approverId?: string;
  approverName?: string;
  responseNote?: string;
  createdAt: string;
  requiresSubstitute: boolean;
}

export interface SubstituteAssignment {
  id: string;
  leaveRequestId?: string;
  originalTeacherId: string;
  originalTeacherName: string;
  substituteTeacherId?: string;
  substituteTeacherName?: string;
  date: string;
  period: number; // Tiết 1, 2, 3, 4, 5
  className: string;
  subject: string;
  status: 'pending' | 'confirmed' | 'rejected';
  createdAt: string;
}

export interface TimetableItem {
  id: string;
  className: string;
  dayOfWeek: number; // 2 -> 6 (Thứ 2 đến Thứ 6)
  period: number; // 1 -> 5 (Sáng), 6 -> 9 (Chiều)
  subject: string;
  teacherId: string;
  teacherName: string;
}

export interface Document {
  id: string;
  title: string;
  docNumber: string;
  type: 'incoming' | 'outgoing'; // Công văn đến, Công văn đi
  category: string; // Chỉ thị, Nghị quyết, Quyết định, Kế hoạch, Khác
  sender: string; // Đơn vị gửi
  receiver: string; // Đơn vị nhận/Người phụ trách
  issueDate: string;
  deadline?: string;
  assignedToId?: string;
  assignedToName?: string;
  status: 'pending' | 'processing' | 'completed' | 'overdue';
  fileUrl?: string;
  notes?: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  assignedToId: string;
  assignedToName: string;
  assignedToRole: string;
  deadline: string;
  status: 'not_started' | 'processing' | 'completed' | 'overdue';
  evidence?: string; // Minh chứng nộp
  feedback?: string;
  createdAt: string;
  creatorName: string;
}

export interface WeeklyPlan {
  id: string;
  weekNumber: number;
  startDate: string;
  endDate: string;
  content: string; // Chi tiết kế hoạch chung từng ngày
  senderName: string;
  createdAt: string;
}

export interface Meeting {
  id: string;
  title: string;
  dateTime: string;
  location: string;
  attendees: string; // Toàn trường, Tổ 1, Tổ 4-5, v.v.
  agenda: string;
  minutes?: string; // Biên bản họp
  checkedInUsers: string[]; // Danh sách ID người dùng đã điểm danh
  readUsers: string[]; // Danh sách ID người dùng đã xem thông báo họp
  status: 'scheduled' | 'completed';
}

export interface Notification {
  id: string;
  senderId: string;
  senderName: string;
  receiverId?: string; // Trống nếu gửi theo vai trò hoặc toàn trường
  receiverRole?: string; // Gửi cho vai trò cụ thể
  receiverName?: string; // Tên người nhận (hoặc đối tượng nhận)
  title: string;
  content: string;
  type: 'general' | 'leave' | 'substitute' | 'document' | 'meeting' | 'task' | 'asset';
  relatedModule?: string;
  relatedId?: string;
  status: 'unread' | 'read';
  createdAt: string;
  readAt?: string;
}

export interface ProfessionalFile {
  id: string;
  teacherId: string;
  teacherName: string;
  fileName: string;
  type: 'lesson_plan' | 'curriculum' | 'activity_log' | 'other';
  typeLabel: string;
  subject: string;
  grade: string;
  uploadedAt: string;
  status: 'pending' | 'approved' | 'rejected';
  approverNote?: string;
  fileUrl?: string;
}

export interface Observation {
  id: string;
  observerId: string;
  observerName: string;
  teacherId: string;
  teacherName: string;
  date: string;
  className: string;
  subject: string;
  lessonName: string;
  criteria1Score: number; // Chuẩn bị thiết bị, đồ dùng
  criteria2Score: number; // Phương pháp giảng dạy
  criteria3Score: number; // Sự tham gia của học sinh
  criteria4Score: number; // Kết quả đạt được
  totalScore: number;
  rating: 'Tốt' | 'Khá' | 'Trung bình' | 'Yếu';
  comments: string;
  createdAt: string;
}

export interface Inspection {
  id: string;
  inspectorName: string;
  inspectedTeacherId: string;
  inspectedTeacherName: string;
  date: string;
  content: string; // Nội dung thanh tra, kiểm tra
  evaluation: string; // Đánh giá kết quả
  rectificationPlan?: string; // Kế hoạch khắc phục sau kiểm tra
  status: 'pending' | 'completed';
}

export interface Emulation {
  id: string;
  teacherId: string;
  teacherName: string;
  points: number; // Điểm thi đua cộng hoặc trừ
  type: 'plus' | 'minus';
  reason: string;
  evidenceDate: string;
  approvedBy: string;
}

export interface Asset {
  id: string;
  code: string; // Mã tài sản
  name: string;
  category: string; // Máy tính, Tivi, Máy chiếu, Bàn ghế, Thiết bị phòng lab, v.v.
  status: 'good' | 'damaged' | 'maintenance' | 'disposed' | 'borrowed';
  statusLabel: string;
  location: string; // Phòng Tin học, Lớp 1A, Phòng Thiết bị, v.v.
  purchaseDate: string;
  maintenanceHistory: { date: string; action: string; note: string }[];
  borrowerName?: string;
  borrowDate?: string;
}

export interface BorrowRequest {
  id: string;
  teacherId: string;
  teacherName: string;
  assetId: string;
  assetName: string;
  borrowDate: string;
  returnDate: string;
  status: 'pending' | 'approved' | 'returned' | 'rejected' | 'overdue';
  statusLabel: string;
  approvedBy?: string;
  createdAt: string;
}

export interface Room {
  id: string;
  name: string;
  type: string; // Phòng tin học, Phòng âm nhạc, Thư viện, Hội trường, v.v.
  bookings: { id: string; teacherId: string; teacherName: string; date: string; periods: number[]; purpose: string; status: 'pending' | 'approved' | 'rejected' }[];
}

export interface Student {
  id: string;
  fullName: string;
  className: string;
  dob: string;
  gender: 'Nam' | 'Nữ';
  ethnicity: string;
  specialCircumstance: string; // Hoàn cảnh đặc biệt: Nghèo, Cận nghèo, Khuyết tật, Không có
  status: 'đang_học' | 'chuyển_đến' | 'chuyển_đi' | 'nghỉ_học';
  notes?: string;
  scoreMath?: number;
  scoreVietnamese?: number;
  conduct?: string;
  parentName?: string;
  parentPhone?: string;
}

export interface SchoolSettings {
  schoolName: string;
  principalName: string;
  academicYear: string;
}

// RICH INITIAL SAMPLE DATA
export const INITIAL_SETTINGS: SchoolSettings = {
  schoolName: "Trường Tiểu học Nguyễn Huệ",
  principalName: "Nguyễn Minh Triết",
  academicYear: "2025 - 2026",
};

export const INITIAL_USERS: User[] = [
  { id: "U01", username: "admin", password: "123", fullName: "Nguyễn Minh Triết", role: "admin", roleLabel: "Hiệu trưởng (Admin)", email: "triet.nm@nguyenhue.edu.vn", phone: "0912345678", department: "Ban Giám hiệu", status: "active", createdAt: "2025-01-01" },
  { id: "U02", username: "phoht", password: "123", fullName: "Lê Thị Thu Thủy", role: "phoht", roleLabel: "Phó Hiệu trưởng", email: "thuy.ltt@nguyenhue.edu.vn", phone: "0912987654", department: "Ban Giám hiệu", status: "active", createdAt: "2025-01-02" },
  { id: "U03", username: "totruong1", password: "123", fullName: "Trần Quốc Bảo", role: "totruong", roleLabel: "Tổ trưởng Tổ 4-5", email: "bao.tq@nguyenhue.edu.vn", phone: "0987654321", department: "Tổ chuyên môn 4-5", status: "active", createdAt: "2025-01-03" },
  { id: "U04", username: "totruong2", password: "123", fullName: "Vũ Hoàng My", role: "totruong", roleLabel: "Tổ trưởng Tổ 1-2-3", email: "my.vh@nguyenhue.edu.vn", phone: "0983124567", department: "Tổ chuyên môn 1-2-3", status: "active", createdAt: "2025-01-04" },
  { id: "U05", username: "giaovien1", password: "123", fullName: "Phạm Hồng Minh", role: "giaovien", roleLabel: "Giáo viên chủ nhiệm 5A", email: "minh.ph@nguyenhue.edu.vn", phone: "0901234567", department: "Tổ chuyên môn 4-5", status: "active", createdAt: "2025-01-05" },
  { id: "U06", username: "giaovien2", password: "123", fullName: "Bùi Tuyết Mai", role: "giaovien", roleLabel: "Giáo viên tiếng Anh", email: "mai.bt@nguyenhue.edu.vn", phone: "0934567890", department: "Tổ bộ môn", status: "active", createdAt: "2025-01-06" },
  { id: "U07", username: "giaovien3", password: "123", fullName: "Lê Minh Quân", role: "giaovien", roleLabel: "Giáo viên Tin học", email: "quan.lm@nguyenhue.edu.vn", phone: "0945678901", department: "Tổ bộ môn", status: "active", createdAt: "2025-01-07" },
  { id: "U08", username: "giaovien4", password: "123", fullName: "Nguyễn Hải Yến", role: "giaovien", roleLabel: "Giáo viên chủ nhiệm 1A", email: "yen.nh@nguyenhue.edu.vn", phone: "0956789012", department: "Tổ chuyên môn 1-2-3", status: "active", createdAt: "2025-01-08" },
  { id: "U09", username: "giaovien5", password: "123", fullName: "Đặng Tiến Dũng", role: "giaovien", roleLabel: "Giáo viên chủ nhiệm 2A", email: "dung.dt@nguyenhue.edu.vn", phone: "0967890123", department: "Tổ chuyên môn 1-2-3", status: "active", createdAt: "2025-01-09" },
  { id: "U10", username: "giaovien6", password: "123", fullName: "Trịnh Thùy Linh", role: "giaovien", roleLabel: "Giáo viên chủ nhiệm 3B", email: "linh.tt@nguyenhue.edu.vn", phone: "0978901234", department: "Tổ chuyên môn 1-2-3", status: "active", createdAt: "2025-01-10" },
  { id: "U11", username: "giaovien7", password: "123", fullName: "Đỗ Kim Oanh", role: "giaovien", roleLabel: "Giáo viên chủ nhiệm 4A", email: "oanh.dk@nguyenhue.edu.vn", phone: "0989012345", department: "Tổ chuyên môn 4-5", status: "active", createdAt: "2025-01-11" },
  { id: "U12", username: "giaovien8", password: "123", fullName: "Ngô Quang Vinh", role: "giaovien", roleLabel: "Giáo viên Thể dục", email: "vinh.nq@nguyenhue.edu.vn", phone: "0990123456", department: "Tổ bộ môn", status: "active", createdAt: "2025-01-12" },
  { id: "U13", username: "giaovien9", password: "123", fullName: "Phùng Mỹ Lệ", role: "giaovien", roleLabel: "Giáo viên Âm nhạc", email: "le.pm@nguyenhue.edu.vn", phone: "0911223344", department: "Tổ bộ môn", status: "active", createdAt: "2025-01-13" },
  { id: "U14", username: "giaovien10", password: "123", fullName: "Lâm Đình Phong", role: "giaovien", roleLabel: "Giáo viên Mỹ thuật", email: "phong.ld@nguyenhue.edu.vn", phone: "0922334455", department: "Tổ bộ môn", status: "active", createdAt: "2025-01-14" },
  { id: "U15", username: "vanphong", password: "123", fullName: "Nguyễn Thị Phương Thảo", role: "vanphong", roleLabel: "Nhân viên Văn phòng", email: "thao.ntp@nguyenhue.edu.vn", phone: "0933445566", department: "Tổ văn phòng", status: "active", createdAt: "2025-01-15" },
  { id: "U16", username: "thietbi", password: "123", fullName: "Phan Văn Đức", role: "thietbi", roleLabel: "Nhân viên Thiết bị", email: "duc.pv@nguyenhue.edu.vn", phone: "0944556677", department: "Tổ thiết bị", status: "active", createdAt: "2025-01-16" }
];

export const INITIAL_TEACHERS: TeacherProfile[] = [
  { id: "T01", fullName: "Nguyễn Minh Triết", gender: "Nam", dob: "1978-05-12", phone: "0912345678", email: "triet.nm@nguyenhue.edu.vn", address: "12 Lạc Long Quân, Quận Tây Hồ, Hà Nội", position: "Hiệu trưởng", department: "Ban Giám hiệu", degree: "Thạc sĩ Quản lý Giáo dục", entryDate: "2000-09-01", history: "Giáo viên Toán THCS (2000-2010), Phó Hiệu trưởng (2010-2018), Hiệu trưởng (2018-nay)", rewards: "Chiến sĩ thi đua cấp Tỉnh, Bằng khen của Bộ trưởng Bộ GD&ĐT", discipline: "Không", notes: "Lãnh đạo gương mẫu, quản trị giỏi." },
  { id: "T02", fullName: "Lê Thị Thu Thủy", gender: "Nữ", dob: "1982-11-24", phone: "0912987654", email: "thuy.ltt@nguyenhue.edu.vn", address: "45 Hùng Vương, Ba Đình, Hà Nội", position: "Phó Hiệu trưởng", department: "Ban Giám hiệu", degree: "Đại học Sư phạm Tiểu học", entryDate: "2004-09-01", history: "Giáo viên chủ nhiệm lớp 5 (2004-2015), Tổ trưởng chuyên môn (2015-2020), Phó Hiệu trưởng chuyên môn (2020-nay)", rewards: "Giáo viên dạy giỏi cấp Thành phố, Chiến sĩ thi đua cấp cơ sở", discipline: "Không" },
  { id: "T03", fullName: "Trần Quốc Bảo", gender: "Nam", dob: "1985-03-15", phone: "0987654321", email: "bao.tq@nguyenhue.edu.vn", address: "88 Cầu Giấy, Hà Nội", position: "Tổ trưởng chuyên môn", department: "Tổ chuyên môn 4-5", degree: "Đại học Sư phạm Tiểu học", entryDate: "2007-09-01", history: "Công tác liên tục tại trường từ 2007", rewards: "Giáo viên dạy giỏi cấp Quận", discipline: "Không" },
  { id: "T04", fullName: "Vũ Hoàng My", gender: "Nữ", dob: "1988-08-09", phone: "0983124567", email: "my.vh@nguyenhue.edu.vn", address: "123 Giải Phóng, Hai Bà Trưng, Hà Nội", position: "Tổ trưởng chuyên môn", department: "Tổ chuyên môn 1-2-3", degree: "Thạc sĩ Tâm lý học Giáo dục", entryDate: "2010-09-01", history: "Công tác giảng dạy và tham vấn học đường", rewards: "Sáng kiến kinh nghiệm cấp Thành phố", discipline: "Không" },
  { id: "T05", fullName: "Phạm Hồng Minh", gender: "Nam", dob: "1990-01-30", phone: "0901234567", email: "minh.ph@nguyenhue.edu.vn", address: "56 Nguyễn Trãi, Thanh Xuân, Hà Nội", position: "Giáo viên chủ nhiệm 5A", department: "Tổ chuyên môn 4-5", degree: "Đại học Sư phạm Giáo dục Tiểu học", entryDate: "2012-09-01", history: "GV chủ nhiệm khối 4, 5 nhiều năm liền", rewards: "Giáo viên chủ nhiệm lớp giỏi cấp Quận", discipline: "Không" },
  { id: "T06", fullName: "Bùi Tuyết Mai", gender: "Nữ", dob: "1993-04-12", phone: "0934567890", email: "mai.bt@nguyenhue.edu.vn", address: "20 Kim Mã, Ba Đình, Hà Nội", position: "Giáo viên tiếng Anh", department: "Tổ bộ môn", degree: "Đại học Sư phạm tiếng Anh, IELTS 7.5", entryDate: "2015-09-01", history: "Giáo viên tiếng Anh liên trường, chuyển về trường năm 2018", rewards: "Chiến sĩ thi đua cấp cơ sở", discipline: "Không" }
];

export const INITIAL_CERTIFICATES: Certificate[] = [
  { id: "C01", teacherName: "Bùi Tuyết Mai", teacherId: "T06", certType: "Chứng chỉ Tiếng Anh", certName: "IELTS Academic Certificate", issuer: "British Council", issueDate: "2024-05-10", expiryDate: "2026-05-10", status: "expiring", notes: "Cần cập nhật hoặc thi lại trước hạn." },
  { id: "C02", teacherName: "Lê Thị Thu Thủy", teacherId: "T02", certType: "Chứng chỉ Quản lý", certName: "Chứng chỉ Quản lý Giáo dục hạng I", issuer: "Học viện Quản lý Giáo dục", issueDate: "2022-09-15", status: "valid" },
  { id: "C03", teacherName: "Nguyễn Minh Triết", teacherId: "T01", certType: "Chứng chỉ Quản lý", certName: "Chứng nhận Bồi dưỡng Lãnh đạo Hiệu trưởng", issuer: "Trường Đại học Sư phạm Hà Nội", issueDate: "2019-12-20", status: "valid" }
];

export const INITIAL_LEAVE_REQUESTS: LeaveRequest[] = [
  { id: "LR01", teacherId: "U05", teacherName: "Phạm Hồng Minh", type: "full_day", typeLabel: "Nghỉ cả ngày", startDate: "2026-07-02", endDate: "2026-07-02", reason: "Khám bệnh định kỳ tại bệnh viện tuyến trung ương.", evidence: "Giấy hẹn khám của bệnh viện Bạch Mai", status: "pending", createdAt: "2026-06-30T10:00:00", requiresSubstitute: true },
  { id: "LR02", teacherId: "U06", teacherName: "Bùi Tuyết Mai", type: "1_period", typeLabel: "Nghỉ 1 tiết", startDate: "2026-06-29", endDate: "2026-06-29", reason: "Giải quyết việc gia đình khẩn cấp vào tiết 4.", status: "approved", approverId: "U01", approverName: "Nguyễn Minh Triết", responseNote: "Đã duyệt nghỉ, bố trí giáo viên khác trực cùng lớp.", createdAt: "2026-06-28T14:30:00", requiresSubstitute: true }
];

export const INITIAL_SUBSTITUTES: SubstituteAssignment[] = [
  { id: "SA01", leaveRequestId: "LR02", originalTeacherId: "U06", originalTeacherName: "Bùi Tuyết Mai", substituteTeacherId: "U07", substituteTeacherName: "Lê Minh Quân", date: "2026-06-29", period: 4, className: "5A", subject: "Tiếng Anh (đổi thành Tin học)", status: "confirmed", createdAt: "2026-06-28T15:00:00" },
  { id: "SA02", leaveRequestId: "LR01", originalTeacherId: "U05", originalTeacherName: "Phạm Hồng Minh", substituteTeacherId: undefined, substituteTeacherName: undefined, date: "2026-07-02", period: 1, className: "5A", subject: "Toán", status: "pending", createdAt: "2026-06-30T10:05:00" },
  { id: "SA03", leaveRequestId: "LR01", originalTeacherId: "U05", originalTeacherName: "Phạm Hồng Minh", substituteTeacherId: undefined, substituteTeacherName: undefined, date: "2026-07-02", period: 2, className: "5A", subject: "Tiếng Việt", status: "pending", createdAt: "2026-06-30T10:05:00" }
];

export const INITIAL_TIMETABLE: TimetableItem[] = [
  { id: "TT01", className: "5A", dayOfWeek: 2, period: 1, subject: "Toán", teacherId: "U05", teacherName: "Phạm Hồng Minh" },
  { id: "TT02", className: "5A", dayOfWeek: 2, period: 2, subject: "Tiếng Việt", teacherId: "U05", teacherName: "Phạm Hồng Minh" },
  { id: "TT03", className: "5A", dayOfWeek: 2, period: 3, subject: "Tiếng Anh", teacherId: "U06", teacherName: "Bùi Tuyết Mai" },
  { id: "TT04", className: "5A", dayOfWeek: 2, period: 4, subject: "Tin học", teacherId: "U07", teacherName: "Lê Minh Quân" },
  { id: "TT05", className: "4A", dayOfWeek: 2, period: 1, subject: "Tiếng Anh", teacherId: "U06", teacherName: "Bùi Tuyết Mai" }
];

export const INITIAL_DOCUMENTS: Document[] = [
  { id: "D01", title: "Kế hoạch tổ chức Tuần sinh hoạt công dân học sinh tiểu học hè 2026", docNumber: "123/KH-PGDĐT", type: "incoming", category: "Kế hoạch", sender: "Phòng Giáo dục và Đào tạo Quận", receiver: "Lê Thị Thu Thủy", issueDate: "2026-06-25", deadline: "2026-07-05", assignedToId: "U02", assignedToName: "Lê Thị Thu Thủy", status: "processing", notes: "Cần xây dựng chi tiết kế hoạch của trường và báo cáo trước ngày 05/07." },
  { id: "D02", title: "Quyết định ban hành Quy chế chi tiêu nội bộ năm học mới", docNumber: "45/QĐ-TTHN", type: "outgoing", category: "Quyết định", sender: "Trường Tiểu học Nguyễn Huệ", receiver: "Toàn thể Cán bộ Giáo viên", issueDate: "2026-06-28", status: "completed", notes: "Đã phổ biến tới toàn thể hội đồng sư phạm nhà trường." }
];

export const INITIAL_TASKS: Task[] = [
  { id: "TA01", title: "Hoàn thiện học bạ điện tử học sinh khối 5", description: "Yêu cầu rà soát kỹ lưỡng điểm số, nhận xét học sinh khối lớp 5 trên phần mềm cơ sở dữ liệu quốc gia trước ngày 5/7.", assignedToId: "U03", assignedToName: "Trần Quốc Bảo", assignedToRole: "Tổ trưởng Tổ 4-5", deadline: "2026-07-05", status: "processing", createdAt: "2026-06-28", creatorName: "Lê Thị Thu Thủy" },
  { id: "TA02", title: "Nộp dự thảo kế hoạch ôn tập hè cho học sinh chậm tiến", description: "Soạn thảo kế hoạch chi tiết, phân công giáo viên phụ trách ôn tập hè cho khối 1, 2, 3.", assignedToId: "U04", assignedToName: "Vũ Hoàng My", assignedToRole: "Tổ trưởng Tổ 1-2-3", deadline: "2026-06-29", status: "completed", evidence: "Báo cáo nộp_du_thao_ke_hoach_on_tap_he.docx", createdAt: "2026-06-22", creatorName: "Lê Thị Thu Thủy" }
];

export const INITIAL_WEEKLY_PLANS: WeeklyPlan[] = [
  { id: "W40", weekNumber: 40, startDate: "2026-06-29", endDate: "2026-07-05", content: "Thứ 2: Chào cờ; GV hoàn tất cập nhật học bạ số.\nThứ 3: Họp tổ chuyên môn chấm chéo hồ sơ sổ sách cuối năm.\nThứ 4: BGH kiểm tra hồ sơ giáo án của các khối lớp.\nThứ 5: 14h00 họp Hội đồng sư phạm triển khai công tác tuyển sinh mới.\nThứ 6: Hoàn thành nộp báo cáo thi đua của các tổ.", senderName: "Nguyễn Minh Triết", createdAt: "2026-06-28" }
];

export const INITIAL_MEETINGS: Meeting[] = [
  { id: "M01", title: "Họp Hội đồng Sư phạm cuối tháng 6 và Triển khai công tác Tuyển sinh", dateTime: "2026-07-02T14:00", location: "Hội trường lớn tầng 2", attendees: "Toàn thể Cán bộ, Giáo viên, Nhân viên", agenda: "1. Đánh giá hoạt động chuyên môn trong tháng;\n2. Phân công nhiệm vụ tuyển sinh lớp 1;\n3. Ý kiến đóng góp của các tổ chuyên môn.", checkedInUsers: ["U01", "U02", "U03", "U04"], readUsers: ["U01", "U02", "U03", "U04", "U05", "U06", "U07"], status: "scheduled" }
];

export const INITIAL_NOTIFICATIONS: Notification[] = [
  { id: "N01", senderId: "U01", senderName: "Nguyễn Minh Triết", receiverRole: "all", title: "Thông báo lịch họp Hội đồng Sư phạm tháng 7", content: "Kính mời toàn thể cán bộ, giáo viên, nhân viên tham dự buổi họp hội đồng sư phạm vào 14h00 ngày 02/07/2026 tại hội trường lớn.", type: "meeting", relatedModule: "meetings", relatedId: "M01", status: "unread", createdAt: "2026-06-30T11:00:00" },
  { id: "N02", senderId: "U05", senderName: "Phạm Hồng Minh", receiverRole: "admin", title: "Đơn xin phép mới của Phạm Hồng Minh", content: "Giáo viên Phạm Hồng Minh vừa gửi đơn xin nghỉ ngày 02/07/2026 đang chờ ban giám hiệu xét duyệt.", type: "leave", relatedModule: "leave", relatedId: "LR01", status: "unread", createdAt: "2026-06-30T10:00:00" }
];

export const INITIAL_PROFESSIONAL_FILES: ProfessionalFile[] = [
  { id: "PF01", teacherId: "U05", teacherName: "Phạm Hồng Minh", fileName: "GiaoAnTuần40_Khoi5_PhanMinh.pdf", type: "lesson_plan", typeLabel: "Kế hoạch bài dạy (Giáo án)", subject: "Tổng hợp", grade: "Khối 5", uploadedAt: "2026-06-28", status: "approved" },
  { id: "PF02", teacherId: "U06", teacherName: "Bùi Tuyết Mai", fileName: "KeHoachDayHoc_TiengAnh_Thang7.docx", type: "curriculum", typeLabel: "Kế hoạch giáo dục", subject: "Tiếng Anh", grade: "Toàn trường", uploadedAt: "2026-06-29", status: "pending" }
];

export const INITIAL_OBSERVATIONS: Observation[] = [
  { id: "O01", observerId: "U02", observerName: "Lê Thị Thu Thủy", teacherId: "U05", teacherName: "Phạm Hồng Minh", date: "2026-06-26", className: "5A", subject: "Toán", lessonName: "Ôn tập về biểu đồ hình quạt tròn", criteria1Score: 4.5, criteria2Score: 4.8, criteria3Score: 4.6, criteria4Score: 4.7, totalScore: 18.6, rating: "Tốt", comments: "Bài dạy được chuẩn bị kỹ lưỡng bằng giáo án điện tử sinh động, tương tác rất tốt với học sinh tiểu học.", createdAt: "2026-06-26T16:30:00" }
];

export const INITIAL_INSPECTIONS: Inspection[] = [
  { id: "I01", inspectorName: "Lê Thị Thu Thủy", inspectedTeacherId: "U08", inspectedTeacherName: "Nguyễn Hải Yến", date: "2026-06-25", content: "Kiểm tra toàn diện hồ sơ sổ sách giáo viên chủ nhiệm khối lớp 1.", evaluation: "Hồ sơ sổ sách đầy đủ, sạch sẽ, cập nhật thông tin học sinh chu đáo. Tuy nhiên cần ghi chi tiết hơn phần nhận xét tuần của học sinh đặc biệt.", rectificationPlan: "Cập nhật chi tiết sổ theo dõi học sinh yếu kém trước ngày 30/6.", status: "completed" }
];

export const INITIAL_EMULATION: Emulation[] = [
  { id: "E01", teacherId: "U05", teacherName: "Phạm Hồng Minh", points: 10, type: "plus", reason: "Bồi dưỡng học sinh đạt giải Ba kỳ thi Trạng Nguyên Tiếng Việt cấp Thành phố.", evidenceDate: "2026-06-20", approvedBy: "Nguyễn Minh Triết" },
  { id: "E02", teacherId: "U07", teacherName: "Lê Minh Quân", points: -2, type: "minus", reason: "Chậm cập nhật tiến độ sử dụng phòng máy vi tính theo quy định.", evidenceDate: "2026-06-24", approvedBy: "Lê Thị Thu Thủy" }
];

export const INITIAL_ASSETS: Asset[] = [
  { id: "A01", code: "AS-COMP-01", name: "Dàn Máy Tính Phòng Tin Học 01", category: "Máy tính", status: "good", statusLabel: "Sử dụng tốt", location: "Phòng máy Tin học tầng 3", purchaseDate: "2024-08-10", maintenanceHistory: [{ date: "2025-12-15", action: "Vệ sinh thiết bị & cài lại HĐH Windows 11", note: "Bảo trì định kỳ bởi KTV" }] },
  { id: "A02", code: "AS-TV-55-A", name: "Smart Tivi Sony 55 inch Lớp 1A", category: "Tivi", status: "damaged", statusLabel: "Hỏng hóc/Lỗi kết nối", location: "Lớp học 1A", purchaseDate: "2023-09-01", maintenanceHistory: [{ date: "2026-06-12", action: "Sửa cổng HDMI và thay đầu thu wifi", note: "Lỗi hiển thị hình ảnh chập chờn" }] },
  { id: "A03", code: "AS-PROJ-03", name: "Máy Chiếu Epson Đa Năng", category: "Máy chiếu", status: "good", statusLabel: "Sử dụng tốt", location: "Phòng Thiết bị dạy học", purchaseDate: "2024-01-20", maintenanceHistory: [] }
];

export const INITIAL_BORROWS: BorrowRequest[] = [
  { id: "BR01", teacherId: "U05", teacherName: "Phạm Hồng Minh", assetId: "A03", assetName: "Máy Chiếu Epson Đa Năng", borrowDate: "2026-06-30", returnDate: "2026-06-30", status: "approved", statusLabel: "Đang mượn (đã duyệt)", approvedBy: "Phan Văn Đức", createdAt: "2026-06-30T07:30:00" },
  { id: "BR02", teacherId: "U06", teacherName: "Bùi Tuyết Mai", assetId: "A03", assetName: "Máy Chiếu Epson Đa Năng", borrowDate: "2026-07-02", returnDate: "2026-07-02", status: "pending", statusLabel: "Chờ duyệt", createdAt: "2026-06-30T10:15:00" }
];

export const INITIAL_ROOMS: Room[] = [
  { id: "R01", name: "Thư viện trường", type: "Thư viện", bookings: [] },
  { id: "R02", name: "Phòng Âm nhạc", type: "Nghệ thuật", bookings: [{ id: "RB01", teacherId: "U13", teacherName: "Phùng Mỹ Lệ", date: "2026-07-01", periods: [1, 2], purpose: "Luyện tập văn nghệ chào mừng năm học mới", status: "approved" }] },
  { id: "R03", name: "Phòng Tin học 01", type: "Tin học", bookings: [] }
];

export const INITIAL_STUDENTS: Student[] = [
  { id: "S001", fullName: "Nguyễn Gia Bảo", className: "5A", dob: "2015-04-10", gender: "Nam", ethnicity: "Kinh", specialCircumstance: "Không", status: "đang_học", notes: "Lớp trưởng gương mẫu, học lực xuất sắc.", scoreMath: 9.5, scoreVietnamese: 9.0, conduct: "Tốt", parentName: "Nguyễn Văn Hùng", parentPhone: "0912111222" },
  { id: "S002", fullName: "Lê Mỹ Chi", className: "5A", dob: "2015-08-15", gender: "Nữ", ethnicity: "Kinh", specialCircumstance: "Nghèo", status: "đang_học", notes: "Gia đình có hoàn cảnh khó khăn, cần hỗ trợ sách giáo khoa đầu năm.", scoreMath: 8.0, scoreVietnamese: 8.5, conduct: "Tốt", parentName: "Lê Hoài Nam", parentPhone: "0983444555" },
  { id: "S003", fullName: "Vàng Seo Sình", className: "1A", dob: "2019-10-20", gender: "Nam", ethnicity: "Mông", specialCircumstance: "Khuyết tật", status: "đang_học", notes: "Gặp khó khăn trong di chuyển, học hòa nhập.", scoreMath: 7.0, scoreVietnamese: 7.5, conduct: "Khá", parentName: "Vàng Seo Phù", parentPhone: "0904555666" }
];

export interface Book {
  id: string;
  title: string;
  author: string;
  status: 'available' | 'borrowed';
  borrowerName?: string;
  borrowDate?: string;
}

export interface HealthRecord {
  id: string;
  studentId: string;
  studentName: string;
  className: string;
  height: number;
  weight: number;
  vaccineInfo: string;
  healthStatus: string;
  checkupDate: string;
}

export const INITIAL_BOOKS: Book[] = [
  { id: "B01", title: "Sách giáo khoa Toán 5 - Chân trời sáng tạo", author: "NXB Giáo Dục", status: "available" },
  { id: "B02", title: "Sách Tiếng Việt lớp 5 - Kết nối tri thức", author: "NXB Giáo Dục", status: "borrowed", borrowerName: "Nguyễn Gia Bảo", borrowDate: "2026-06-25" },
  { id: "B03", title: "Cố vấn Sư phạm Tiểu học", author: "Vũ Hồng Hà", status: "available" }
];

export const INITIAL_HEALTH: HealthRecord[] = [
  { id: "HR01", studentId: "S001", studentName: "Nguyễn Gia Bảo", className: "5A", height: 142, weight: 36, vaccineInfo: "Lao, Viêm gan B, Sởi đầy đủ", healthStatus: "Thể chất Tốt", checkupDate: "2026-05-15" },
  { id: "HR02", studentId: "S002", studentName: "Lê Mỹ Chi", className: "5A", height: 138, weight: 32, vaccineInfo: "Tiêm phòng Sởi & Rubella đầy đủ", healthStatus: "Bình thường", checkupDate: "2026-05-15" }
];

