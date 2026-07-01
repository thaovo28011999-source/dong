import React, { useState } from 'react';
import { User, Notification } from '../types';
import { BellRing, Check, Mail, Inbox, Clock, Send, Plus, Trash2 } from 'lucide-react';

interface NotificationsInboxProps {
  currentUser: User;
  users: User[];
  notifications: Notification[];
  onAddNotification: (notif: Notification) => void;
  onMarkAsRead: (id: string) => void;
  onDeleteNotification: (id: string) => void;
}

export default function NotificationsInbox({
  currentUser,
  users,
  notifications,
  onAddNotification,
  onMarkAsRead,
  onDeleteNotification
}: NotificationsInboxProps) {
  const [activeTab, setActiveTab] = useState<'received' | 'sent'>('received');
  const [showAddNotifModal, setShowAddNotifModal] = useState(false);

  // Form state
  const [notifForm, setNotifForm] = useState({
    title: '',
    receiverRole: 'all',
    receiverId: '',
    content: ''
  });

  // Received notifications (matching receiverRole or receiverId)
  const receivedNotifs = notifications.filter(n => 
    n.receiverId === currentUser.id || 
    n.receiverRole === currentUser.role || 
    n.receiverRole === 'all'
  );

  // Sent notifications (matching senderId)
  const sentNotifs = notifications.filter(n => n.senderId === currentUser.id);

  const handleSendNotif = (e: React.FormEvent) => {
    e.preventDefault();
    if (!notifForm.title || !notifForm.content) return;

    let receiverName = 'Tất cả thành viên';
    if (notifForm.receiverId) {
      const u = users.find(x => x.id === notifForm.receiverId);
      if (u) receiverName = u.fullName;
    } else if (notifForm.receiverRole !== 'all') {
      receiverName = `Toàn bộ ${notifForm.receiverRole === 'giaovien' ? 'Giáo viên' : 'Nhân viên'}`;
    }

    const newNotif: Notification = {
      id: 'N' + Date.now().toString().slice(-4),
      title: notifForm.title.trim(),
      content: notifForm.content.trim(),
      senderId: currentUser.id,
      senderName: currentUser.fullName,
      receiverRole: notifForm.receiverRole as any,
      receiverId: notifForm.receiverId || undefined,
      receiverName,
      type: 'general',
      status: 'unread',
      createdAt: new Date().toISOString()
    };

    onAddNotification(newNotif);
    setShowAddNotifModal(false);
    setNotifForm({
      title: '',
      receiverRole: 'all',
      receiverId: '',
      content: ''
    });
    alert('Đã gửi thông báo chỉ thị nội bộ thành công!');
  };

  return (
    <div className="space-y-6" id="notifications-inbox-root">
      
      {/* Inbox Header */}
      <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm space-y-4">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h2 className="text-sm font-bold text-gray-900 uppercase tracking-wider flex items-center gap-2">
              <BellRing className="text-indigo-600" size={18} /> Hệ thống thông báo & điều hành số
            </h2>
            <p className="text-xs text-gray-500 mt-1">Liên lạc trực tiếp, gửi thông báo khẩn cấp tới giáo viên, bộ môn, ban giám hiệu.</p>
          </div>

          <button
            onClick={() => setShowAddNotifModal(true)}
            className="flex items-center gap-1.5 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold transition cursor-pointer self-start"
          >
            <Plus size={16} /> Gửi thông báo mới
          </button>
        </div>

        {/* Tab filters */}
        <div className="flex gap-2 border-t border-gray-50 pt-4">
          <button
            onClick={() => setActiveTab('received')}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition cursor-pointer ${
              activeTab === 'received' ? 'bg-indigo-50 text-indigo-700' : 'text-gray-500 hover:bg-slate-50'
            }`}
          >
            <Inbox size={14} /> Hộp thư đến ({receivedNotifs.length})
          </button>
          <button
            onClick={() => setActiveTab('sent')}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition cursor-pointer ${
              activeTab === 'sent' ? 'bg-indigo-50 text-indigo-700' : 'text-gray-500 hover:bg-slate-50'
            }`}
          >
            <Send size={14} /> Thư đã gửi ({sentNotifs.length})
          </button>
        </div>
      </div>

      {/* Message List area */}
      <div className="space-y-3">
        {activeTab === 'received' ? (
          receivedNotifs.length > 0 ? (
            receivedNotifs.map(n => (
              <div 
                key={n.id} 
                className={`p-4 rounded-2xl border transition ${
                  n.status === 'unread' 
                    ? 'bg-indigo-50/25 border-indigo-100 shadow-sm shadow-indigo-50/20' 
                    : 'bg-white border-gray-100'
                } flex flex-col md:flex-row md:items-start justify-between gap-4`}
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <h4 className={`text-xs ${n.status === 'unread' ? 'font-black text-gray-900' : 'font-bold text-gray-800'}`}>
                      {n.title}
                    </h4>
                    {n.status === 'unread' && (
                      <span className="bg-indigo-600 text-white font-extrabold text-[8px] px-1.5 py-0.5 rounded-full uppercase animate-pulse">Mới</span>
                    )}
                  </div>
                  <p className="text-xs text-gray-600 leading-relaxed whitespace-pre-wrap">{n.content}</p>
                  <span className="text-[10px] text-gray-400 block pt-1">
                    Người gửi: <span className="font-bold text-indigo-600">{n.senderName}</span> | Gửi lúc {new Date(n.createdAt).toLocaleDateString('vi-VN')} {new Date(n.createdAt).toLocaleTimeString('vi-VN', {hour: '2-digit', minute: '2-digit'})}
                  </span>
                </div>

                {n.status === 'unread' && (
                  <button
                    onClick={() => onMarkAsRead(n.id)}
                    className="p-1.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 rounded-lg text-[10px] font-bold shrink-0 transition flex items-center gap-1 cursor-pointer self-start"
                  >
                    <Check size={12} /> Đã đọc
                  </button>
                )}
              </div>
            ))
          ) : (
            <div className="text-center py-10 bg-white rounded-2xl border border-gray-100 text-gray-400 text-xs">
              Hộp thư đến của bạn hoàn toàn trống.
            </div>
          )
        ) : (
          sentNotifs.length > 0 ? (
            sentNotifs.map(n => (
              <div key={n.id} className="p-4 bg-white border border-gray-100 rounded-2xl space-y-2 text-xs text-gray-700">
                <div className="flex items-center justify-between border-b border-gray-50 pb-2">
                  <span className="font-bold text-gray-900">{n.title}</span>
                  <span className="text-gray-400">{new Date(n.createdAt).toLocaleDateString('vi-VN')}</span>
                </div>
                <p className="text-gray-600 leading-relaxed whitespace-pre-wrap">{n.content}</p>
                <div className="flex items-center justify-between pt-1 border-t border-gray-50 text-[10px] text-gray-400">
                  <span>Người nhận: <strong>{n.receiverName}</strong></span>
                  <button
                    onClick={() => onDeleteNotification(n.id)}
                    className="text-rose-600 font-semibold hover:underline cursor-pointer"
                  >
                    Thu hồi thông báo
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-10 bg-white rounded-2xl border border-gray-100 text-gray-400 text-xs">
              Bạn chưa gửi thông báo nào gần đây.
            </div>
          )
        )}
      </div>

      {/* Send announcement modal */}
      {showAddNotifModal && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl w-full max-w-md border border-gray-100 overflow-hidden shadow-2xl">
            <div className="px-5 py-4 bg-slate-50 border-b border-gray-100 flex items-center justify-between">
              <h3 className="font-bold text-gray-900 text-sm">Gửi thông báo điều hành số</h3>
              <button onClick={() => setShowAddNotifModal(false)} className="text-gray-400 hover:text-gray-600">✕</button>
            </div>
            <form onSubmit={handleSendNotif} className="p-5 space-y-4 text-xs">
              
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">Đối tượng tiếp nhận *</label>
                <select
                  value={notifForm.receiverRole}
                  onChange={e => setNotifForm({...notifForm, receiverRole: e.target.value, receiverId: ''})}
                  className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none bg-white text-gray-800"
                >
                  <option value="all">Toàn bộ Cán bộ Giáo viên & Nhân viên (all)</option>
                  <option value="giaovien">Toàn bộ Giáo viên giảng dạy</option>
                  <option value="vanphong">Tổ Nhân viên Văn phòng</option>
                  <option value="thietbi">Tổ Nhân viên Thiết bị</option>
                  <option value="individual">Gửi riêng cho cá nhân cụ thể</option>
                </select>
              </div>

              {notifForm.receiverRole === 'individual' && (
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5">Chọn cá nhân nhận thông báo *</label>
                  <select
                    value={notifForm.receiverId}
                    onChange={e => setNotifForm({...notifForm, receiverId: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none bg-white text-gray-800"
                    required
                  >
                    <option value="">-- Chọn một thành viên --</option>
                    {users.map(u => (
                      <option key={u.id} value={u.id}>{u.fullName} ({u.roleLabel})</option>
                    ))}
                  </select>
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">Tiêu đề thông báo *</label>
                <input
                  type="text"
                  value={notifForm.title}
                  onChange={e => setNotifForm({...notifForm, title: e.target.value})}
                  placeholder="Ví dụ: Chỉ thị rà soát lớp học hè..."
                  className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">Nội dung thông báo cụ thể *</label>
                <textarea
                  value={notifForm.content}
                  onChange={e => setNotifForm({...notifForm, content: e.target.value})}
                  placeholder="Nhập nội dung chỉ đạo điều hành chi tiết..."
                  rows={4}
                  className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none"
                  required
                />
              </div>

              <div className="flex items-center justify-end gap-2.5">
                <button type="button" onClick={() => setShowAddNotifModal(false)} className="px-4 py-2 border border-gray-200 hover:bg-gray-50 text-gray-600 rounded-xl">Hủy</button>
                <button type="submit" className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold cursor-pointer">Gửi thông báo</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
