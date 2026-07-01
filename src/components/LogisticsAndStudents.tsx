import React, { useState } from 'react';
import { User, Asset, Book, Student, HealthRecord } from '../types';
import { 
  Plus, 
  Trash2, 
  Check, 
  X, 
  BookOpen, 
  ShieldAlert, 
  FileText, 
  History, 
  HeartPulse, 
  GraduationCap, 
  RefreshCw,
  Search,
  Filter
} from 'lucide-react';

interface LogisticsAndStudentsProps {
  currentUser: User;
  users: User[];
  assets: Asset[];
  books: Book[];
  students: Student[];
  healthRecords: HealthRecord[];
  onAddAssetBorrow: (id: string, borrowerId: string, borrowerName: string, date: string) => void;
  onReturnAsset: (id: string) => void;
  onAddBookBorrow: (id: string, borrowerName: string, date: string) => void;
  onReturnBook: (id: string) => void;
  onUpdateStudentGrade: (id: string, math: number, vietnamese: number, conduct: string) => void;
  onAddHealthRecord: (record: HealthRecord) => void;
}

type TabKey = 'assets' | 'library' | 'students' | 'health';

export default function LogisticsAndStudents({
  currentUser,
  users,
  assets,
  books,
  students,
  healthRecords,
  onAddAssetBorrow,
  onReturnAsset,
  onAddBookBorrow,
  onReturnBook,
  onUpdateStudentGrade,
  onAddHealthRecord
}: LogisticsAndStudentsProps) {
  const [activeTab, setActiveTab] = useState<TabKey>('assets');

  // Search states
  const [studentSearch, setStudentSearch] = useState('');
  const [classFilter, setClassFilter] = useState('5A');

  // Asset borrowing form state
  const [selectedAsset, setSelectedAsset] = useState<Asset | null>(null);
  const [borrowerIdForm, setBorrowerIdForm] = useState('');

  // Library borrowing state
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [borrowerNameForm, setBorrowerNameForm] = useState('');

  // Student editing state
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [gradeMath, setGradeMath] = useState(10);
  const [gradeVN, setGradeVN] = useState(10);
  const [conductState, setConductState] = useState('Tốt');

  // Health record addition
  const [showAddHealth, setShowAddHealth] = useState(false);
  const [healthForm, setHealthForm] = useState({
    studentId: '',
    height: 140,
    weight: 35,
    vaccineInfo: 'Đầy đủ',
    healthStatus: 'Bình thường'
  });

  const handleBorrowAsset = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedAsset || !borrowerIdForm) return;

    const borrower = users.find(u => u.id === borrowerIdForm);
    if (!borrower) return;

    onAddAssetBorrow(selectedAsset.id, borrower.id, borrower.fullName, new Date().toISOString().split('T')[0]);
    setSelectedAsset(null);
    setBorrowerIdForm('');
    alert('Đăng ký mượn thiết bị thành công!');
  };

  const handleBorrowBook = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedBook || !borrowerNameForm) return;

    onAddBookBorrow(selectedBook.id, borrowerNameForm, new Date().toISOString().split('T')[0]);
    setSelectedBook(null);
    setBorrowerNameForm('');
    alert('Đăng ký mượn sách thư viện thành công!');
  };

  const handleSaveGrades = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedStudent) return;

    onUpdateStudentGrade(selectedStudent.id, Number(gradeMath), Number(gradeVN), conductState);
    setSelectedStudent(null);
    alert('Cập nhật học bạ số thành công!');
  };

  const handleSaveHealth = (e: React.FormEvent) => {
    e.preventDefault();
    if (!healthForm.studentId) return;

    const matchedStudent = students.find(s => s.id === healthForm.studentId);
    if (!matchedStudent) return;

    const newRec: HealthRecord = {
      id: 'H' + Date.now().toString().slice(-4),
      studentId: matchedStudent.id,
      studentName: matchedStudent.fullName,
      className: matchedStudent.className,
      height: Number(healthForm.height),
      weight: Number(healthForm.weight),
      vaccineInfo: healthForm.vaccineInfo,
      healthStatus: healthForm.healthStatus,
      checkupDate: new Date().toISOString().split('T')[0]
    };

    onAddHealthRecord(newRec);
    setShowAddHealth(false);
    alert('Đã cập nhật phiếu khám sức khỏe định kỳ!');
  };

  return (
    <div className="space-y-6" id="logistics-students-root">
      
      {/* Sub tabs head */}
      <div className="flex border-b border-gray-100 bg-white p-2 rounded-2xl gap-2 shadow-xs">
        <button
          onClick={() => setActiveTab('assets')}
          className={`flex-1 md:flex-initial flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold transition cursor-pointer ${
            activeTab === 'assets' ? 'bg-indigo-600 text-white shadow-sm' : 'text-gray-500 hover:bg-slate-50'
          }`}
        >
          Mượn trả Thiết bị ({assets.length})
        </button>
        <button
          onClick={() => setActiveTab('library')}
          className={`flex-1 md:flex-initial flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold transition cursor-pointer ${
            activeTab === 'library' ? 'bg-indigo-600 text-white shadow-sm' : 'text-gray-500 hover:bg-slate-50'
          }`}
        >
          <BookOpen size={16} /> Quản lý Thư viện ({books.length})
        </button>
        <button
          onClick={() => setActiveTab('students')}
          className={`flex-1 md:flex-initial flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold transition cursor-pointer ${
            activeTab === 'students' ? 'bg-indigo-600 text-white shadow-sm' : 'text-gray-500 hover:bg-slate-50'
          }`}
        >
          <GraduationCap size={16} /> Học bạ số học sinh ({students.length})
        </button>
        <button
          onClick={() => setActiveTab('health')}
          className={`flex-1 md:flex-initial flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold transition cursor-pointer ${
            activeTab === 'health' ? 'bg-indigo-600 text-white shadow-sm' : 'text-gray-500 hover:bg-slate-50'
          }`}
        >
          <HeartPulse size={16} /> Y tế học đường ({healthRecords.length})
        </button>
      </div>

      {/* 1. ASSET TRACKING */}
      {activeTab === 'assets' && (
        <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm space-y-5">
          <div>
            <h3 className="text-sm font-bold text-gray-900 uppercase">Sổ Thiết Bị, Đồ Dùng Dạy Học & Phòng Chức Năng</h3>
            <p className="text-xs text-gray-500">Xem danh sách thiết bị dạy học (máy chiếu, mic, phòng tin học) và tiến hành mượn/trả nhanh chóng.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {assets.map(a => (
              <div key={a.id} className="border border-gray-100 hover:border-indigo-100 p-4 rounded-2xl space-y-3 transition flex flex-col justify-between">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] bg-slate-100 text-gray-600 px-2.5 py-0.5 rounded-full font-bold">
                      {a.category}
                    </span>
                    <span className="text-[10px] text-gray-400 font-semibold">#{a.id}</span>
                  </div>
                  <h4 className="text-xs font-bold text-gray-900">{a.name}</h4>
                  <p className="text-xs text-gray-500">Vị trí: {a.location}</p>
                  
                  {a.status === 'borrowed' && (
                    <div className="bg-amber-50 p-2 rounded-xl text-[11px] border border-amber-100 text-amber-900 leading-relaxed">
                      <strong>Đang mượn bởi:</strong> {a.borrowerName} <br/>
                      Ngày mượn: {a.borrowDate}
                    </div>
                  )}
                </div>

                <div className="pt-3 border-t border-gray-50 flex items-center justify-end">
                  {a.status === 'good' ? (
                    <button
                      onClick={() => { setSelectedAsset(a); setBorrowerIdForm(''); }}
                      className="px-3.5 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-[10px] font-bold transition cursor-pointer"
                    >
                      Mượn thiết bị
                    </button>
                  ) : a.status === 'borrowed' ? (
                    <button
                      onClick={() => onReturnAsset(a.id)}
                      className="px-3.5 py-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 rounded-xl text-[10px] font-bold transition cursor-pointer"
                    >
                      Bấm trả thiết bị
                    </button>
                  ) : (
                    <span className="text-[10px] text-rose-600 bg-rose-50 px-2.5 py-1 rounded-full font-bold">
                      ⚠️ Thiết bị hỏng/bảo trì
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Asset borrow modal */}
          {selectedAsset && (
            <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4 z-50">
              <div className="bg-white rounded-3xl w-full max-w-sm border border-gray-100 overflow-hidden shadow-2xl">
                <div className="px-5 py-4 bg-slate-50 border-b border-gray-100 flex items-center justify-between">
                  <h3 className="font-bold text-gray-900 text-sm">Phiếu đăng ký mượn thiết bị</h3>
                  <button onClick={() => setSelectedAsset(null)} className="text-gray-400 hover:text-gray-600">✕</button>
                </div>
                <form onSubmit={handleBorrowAsset} className="p-5 space-y-4 text-xs">
                  <p className="font-semibold text-gray-800">Thiết bị: {selectedAsset.name}</p>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">Chọn giáo viên mượn thiết bị *</label>
                    <select
                      value={borrowerIdForm}
                      onChange={(e) => setBorrowerIdForm(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none bg-white text-gray-800"
                      required
                    >
                      <option value="">-- Chọn giáo viên --</option>
                      {users.map(u => (
                        <option key={u.id} value={u.id}>{u.fullName} ({u.roleLabel})</option>
                      ))}
                    </select>
                  </div>
                  <div className="flex items-center justify-end gap-2.5">
                    <button type="button" onClick={() => setSelectedAsset(null)} className="px-4 py-2 border border-gray-200 hover:bg-gray-50 text-gray-600 rounded-xl">Hủy</button>
                    <button type="submit" className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold cursor-pointer">Xác nhận mượn</button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </div>
      )}

      {/* 2. LIBRARY MANAGEMENT */}
      {activeTab === 'library' && (
        <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm space-y-5">
          <div>
            <h3 className="text-sm font-bold text-gray-900 uppercase">Sổ Quản Lý Sách & Cho Mượn Trả</h3>
            <p className="text-xs text-gray-500">Tìm kiếm và điều hành quy trình mượn trả sách trong tủ sách giáo dục nhà trường.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {books.map(b => (
              <div key={b.id} className="border border-gray-100 hover:border-indigo-100 p-4 rounded-2xl space-y-3 transition flex flex-col justify-between">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded-full font-bold">
                      {b.author}
                    </span>
                    <span className="text-[10px] text-gray-400 font-semibold">#{b.id}</span>
                  </div>
                  <h4 className="text-xs font-bold text-gray-900">{b.title}</h4>
                  
                  {b.status === 'borrowed' && (
                    <div className="bg-amber-50 p-2.5 rounded-xl text-[11px] text-amber-900 border border-amber-100">
                      <strong>Người mượn:</strong> {b.borrowerName} <br/>
                      Ngày mượn: {b.borrowDate}
                    </div>
                  )}
                </div>

                <div className="pt-3 border-t border-gray-50 flex items-center justify-end">
                  {b.status === 'available' ? (
                    <button
                      onClick={() => { setSelectedBook(b); setBorrowerNameForm(''); }}
                      className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-[10px] font-bold transition cursor-pointer"
                    >
                      Đăng ký mượn
                    </button>
                  ) : (
                    <button
                      onClick={() => onReturnBook(b.id)}
                      className="px-3 py-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 rounded-xl text-[10px] font-bold transition cursor-pointer"
                    >
                      Báo đã trả sách
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Book borrow modal */}
          {selectedBook && (
            <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4 z-50">
              <div className="bg-white rounded-3xl w-full max-w-sm border border-gray-100 overflow-hidden shadow-2xl">
                <div className="px-5 py-4 bg-slate-50 border-b border-gray-100 flex items-center justify-between">
                  <h3 className="font-bold text-gray-900 text-sm">Đăng ký mượn sách thư viện</h3>
                  <button onClick={() => setSelectedBook(null)} className="text-gray-400 hover:text-gray-600">✕</button>
                </div>
                <form onSubmit={handleBorrowBook} className="p-5 space-y-4 text-xs">
                  <p className="font-semibold text-gray-800">Sách: {selectedBook.title}</p>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">Tên học sinh hoặc giáo viên mượn sách *</label>
                    <input
                      type="text"
                      value={borrowerNameForm}
                      onChange={(e) => setBorrowerNameForm(e.target.value)}
                      placeholder="Nhập họ tên đầy đủ..."
                      className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none"
                      required
                    />
                  </div>
                  <div className="flex items-center justify-end gap-2.5">
                    <button type="button" onClick={() => setSelectedBook(null)} className="px-4 py-2 border border-gray-200 hover:bg-gray-50 text-gray-600 rounded-xl">Hủy</button>
                    <button type="submit" className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold cursor-pointer">Xác nhận mượn</button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </div>
      )}

      {/* 3. STUDENT DIGITAL SCHOOL RECORDS (HỌC BẠ SỐ) */}
      {activeTab === 'students' && (
        <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm space-y-5">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h3 className="text-sm font-bold text-gray-900 uppercase">Học bạ số tiểu học điện tử</h3>
              <p className="text-xs text-gray-500">Xem và sửa đổi điểm thi đua học tập, nhận xét năng lực phẩm chất học sinh trực tuyến.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 shrink-0">
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-2.5 flex items-center text-gray-400 pointer-events-none">
                  <Search size={14} />
                </span>
                <input
                  type="text"
                  placeholder="Họ tên học sinh..."
                  value={studentSearch}
                  onChange={(e) => setStudentSearch(e.target.value)}
                  className="pl-8 pr-3 py-1.5 border border-gray-200 rounded-xl text-xs focus:outline-none"
                />
              </div>

              <select
                value={classFilter}
                onChange={(e) => setClassFilter(e.target.value)}
                className="px-2 py-1.5 border border-gray-200 rounded-xl text-xs bg-white text-gray-700 font-semibold"
              >
                <option value="5A">Lớp 5A</option>
                <option value="4A">Lớp 4A</option>
                <option value="1A">Lớp 1A</option>
              </select>
            </div>
          </div>

          <div className="overflow-x-auto border border-gray-100 rounded-xl">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-50 border-b border-gray-100 text-gray-600 font-bold">
                  <th className="p-4">Họ và tên học sinh</th>
                  <th className="p-4">Lớp</th>
                  <th className="p-4">Phụ huynh (SĐT)</th>
                  <th className="p-4">Điểm Toán cuối kỳ</th>
                  <th className="p-4">Điểm Tiếng Việt</th>
                  <th className="p-4">Hạnh kiểm rèn luyện</th>
                  <th className="p-4 text-center">Nhận xét / Cho điểm</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50 text-gray-700">
                {students
                  .filter(s => s.className === classFilter && s.fullName.toLowerCase().includes(studentSearch.toLowerCase()))
                  .map(s => (
                    <tr key={s.id} className="hover:bg-slate-50/50">
                      <td className="p-4">
                        <span className="font-bold text-gray-900 block">{s.fullName}</span>
                        <span className="text-[10px] text-gray-400 block">Mã HS: {s.id}</span>
                      </td>
                      <td className="p-4 font-semibold text-gray-600">{s.className}</td>
                      <td className="p-4">
                        <span className="block text-gray-700">{s.parentName}</span>
                        <span className="text-[10px] text-gray-400 block mt-0.5">{s.parentPhone}</span>
                      </td>
                      <td className="p-4 font-extrabold text-indigo-700">{s.scoreMath !== undefined ? s.scoreMath : '---'}đ</td>
                      <td className="p-4 font-extrabold text-indigo-700">{s.scoreVietnamese !== undefined ? s.scoreVietnamese : '---'}đ</td>
                      <td className="p-4">
                        <span className="bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded-full font-bold text-[10px]">
                          {s.conduct || 'Chưa xếp'}
                        </span>
                      </td>
                      <td className="p-4 text-center">
                        <button
                          onClick={() => {
                            setSelectedStudent(s);
                            setGradeMath(s.scoreMath || 10);
                            setGradeVN(s.scoreVietnamese || 10);
                            setConductState(s.conduct || 'Tốt');
                          }}
                          className="text-xs font-bold text-indigo-600 hover:text-indigo-700 cursor-pointer"
                        >
                          Sửa học bạ số
                        </button>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>

          {/* Student edit grades modal */}
          {selectedStudent && (
            <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4 z-50">
              <div className="bg-white rounded-3xl w-full max-w-sm border border-gray-100 overflow-hidden shadow-2xl">
                <div className="px-5 py-4 bg-slate-50 border-b border-gray-100 flex items-center justify-between">
                  <h3 className="font-bold text-gray-900 text-sm">Cập nhật Học bạ điện tử</h3>
                  <button onClick={() => setSelectedStudent(null)} className="text-gray-400 hover:text-gray-600">✕</button>
                </div>
                <form onSubmit={handleSaveGrades} className="p-5 space-y-4 text-xs">
                  <p className="font-semibold text-gray-800">Học sinh: {selectedStudent.fullName} ({selectedStudent.className})</p>
                  
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1.5">Điểm Toán cuối kỳ *</label>
                      <input
                        type="number"
                        min="0"
                        max="10"
                        step="0.5"
                        value={gradeMath}
                        onChange={e => setGradeMath(Number(e.target.value))}
                        className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1.5">Điểm Tiếng Việt cuối kỳ *</label>
                      <input
                        type="number"
                        min="0"
                        max="10"
                        step="0.5"
                        value={gradeVN}
                        onChange={e => setGradeVN(Number(e.target.value))}
                        className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">Đánh giá Hạnh kiểm / Rèn luyện *</label>
                    <select
                      value={conductState}
                      onChange={e => setConductState(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none bg-white text-gray-800"
                    >
                      <option value="Tốt">Hoàn thành Xuất sắc (Tốt)</option>
                      <option value="Khá">Hoàn thành Tốt (Khá)</option>
                      <option value="Đạt">Đạt yêu cầu (Trung bình)</option>
                      <option value="Cần cố gắng">Cần cố gắng</option>
                    </select>
                  </div>

                  <div className="flex items-center justify-end gap-2.5">
                    <button type="button" onClick={() => setSelectedStudent(null)} className="px-4 py-2 border border-gray-200 hover:bg-gray-50 text-gray-600 rounded-xl">Hủy</button>
                    <button type="submit" className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold cursor-pointer">Lưu học bạ</button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </div>
      )}

      {/* 4. HEALTH CARE RECORDINGS */}
      {activeTab === 'health' && (
        <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-gray-900 uppercase">Sổ Theo Dõi Sức Khỏe Học Đường Định Kỳ</h3>
              <p className="text-xs text-gray-500">Quản lý các chỉ số thể chất học sinh (chiều cao, cân nặng, tiêm chủng) để y tế học đường chăm sóc tốt nhất.</p>
            </div>
            <button
              onClick={() => setShowAddHealth(true)}
              className="flex items-center gap-1 px-3 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold transition cursor-pointer"
            >
              <Plus size={14} /> Ghi nhận phiếu khám sức khỏe
            </button>
          </div>

          <div className="space-y-3">
            {healthRecords.map(hr => (
              <div key={hr.id} className="p-4 border border-gray-100 rounded-2xl space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-gray-900">{hr.studentName} ({hr.className})</span>
                  <span className="text-gray-400 font-semibold">{hr.checkupDate}</span>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 border-t border-gray-50 pt-2 text-gray-600">
                  <div><strong>Chiều cao:</strong> {hr.height} cm</div>
                  <div><strong>Cân nặng:</strong> {hr.weight} kg</div>
                  <div><strong>Tình trạng y tế:</strong> {hr.healthStatus}</div>
                  <div><strong>Tiêm chủng vaccine:</strong> {hr.vaccineInfo}</div>
                </div>
              </div>
            ))}
          </div>

          {showAddHealth && (
            <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4 z-50">
              <div className="bg-white rounded-3xl w-full max-w-md border border-gray-100 overflow-hidden shadow-2xl">
                <div className="px-5 py-4 bg-slate-50 border-b border-gray-100 flex items-center justify-between">
                  <h3 className="font-bold text-gray-900 text-sm">Tạo phiếu khám sức khỏe định kỳ</h3>
                  <button onClick={() => setShowAddHealth(false)} className="text-gray-400 hover:text-gray-600">✕</button>
                </div>
                <form onSubmit={handleSaveHealth} className="p-5 space-y-4 text-xs">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">Chọn học sinh khám bệnh *</label>
                    <select
                      value={healthForm.studentId}
                      onChange={e => setHealthForm({...healthForm, studentId: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none bg-white text-gray-800"
                      required
                    >
                      <option value="">-- Chọn học sinh --</option>
                      {students.map(s => (
                        <option key={s.id} value={s.id}>{s.fullName} ({s.className})</option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1.5">Chiều cao (cm) *</label>
                      <input
                        type="number"
                        value={healthForm.height}
                        onChange={e => setHealthForm({...healthForm, height: Number(e.target.value)})}
                        className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1.5">Cân nặng (kg) *</label>
                      <input
                        type="number"
                        value={healthForm.weight}
                        onChange={e => setHealthForm({...healthForm, weight: Number(e.target.value)})}
                        className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">Khám lâm sàng / Tình trạng thể chất *</label>
                    <input
                      type="text"
                      value={healthForm.healthStatus}
                      onChange={e => setHealthForm({...healthForm, healthStatus: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">Thông tin tiêm chủng vaccine *</label>
                    <input
                      type="text"
                      value={healthForm.vaccineInfo}
                      onChange={e => setHealthForm({...healthForm, vaccineInfo: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none"
                      required
                    />
                  </div>

                  <div className="flex items-center justify-end gap-2.5">
                    <button type="button" onClick={() => setShowAddHealth(false)} className="px-4 py-2 border border-gray-200 hover:bg-gray-50 text-gray-600 rounded-xl">Hủy</button>
                    <button type="submit" className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold cursor-pointer">Lưu phiếu sức khỏe</button>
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
