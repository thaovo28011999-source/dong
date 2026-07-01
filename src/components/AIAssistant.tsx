import React, { useState, useRef, useEffect } from 'react';
import { Sparkles, Send, Copy, Check, FileText, ChevronRight, PenTool, RefreshCw, Trash2 } from 'lucide-react';

interface Message {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
}

export default function AIAssistant() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'm1',
      sender: 'ai',
      text: 'Xin chào! Tôi là Trợ lý Trí tuệ Nhân tạo hỗ trợ Ban Giám hiệu và Giáo viên trường tiểu học Nguyễn Huệ. Tôi có thể giúp thầy/cô soạn thảo công văn, lên kế hoạch tuần, gợi ý phân công dạy thay, nhận xét giờ dự hoặc kiểm tra lỗi chính tả. Hãy chọn một mẫu bên trái hoặc nhập yêu cầu trực tiếp bên dưới nhé!',
      timestamp: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll chat
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleCopyText = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleSend = async (customPrompt?: string) => {
    const promptToSend = customPrompt || input;
    if (!promptToSend.trim() || loading) return;

    const userMsg: Message = {
      id: 'user-' + Date.now(),
      sender: 'user',
      text: promptToSend,
      timestamp: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    if (!customPrompt) setInput('');
    setLoading(true);

    try {
      const response = await fetch('/api/gemini/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          prompt: promptToSend,
          systemInstruction: "Bạn là một chuyên gia quản trị trường học và cố vấn sư phạm tiểu học tại Việt Nam. Khi người dùng yêu cầu soạn thảo văn bản, hãy tạo ra các văn bản mẫu chuẩn mực nhất, hành văn trang trọng, mạch lạc, đúng thể thức văn bản hành chính Việt Nam. Ngôn ngữ hoàn toàn bằng tiếng Việt.",
        })
      });

      const data = await response.json();

      if (data.error) {
        setMessages(prev => [...prev, {
          id: 'ai-error-' + Date.now(),
          sender: 'ai',
          text: `⚠️ Có lỗi xảy ra: ${data.error}`,
          timestamp: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })
        }]);
      } else {
        setMessages(prev => [...prev, {
          id: 'ai-' + Date.now(),
          sender: 'ai',
          text: data.text || 'Trợ lý AI không phản hồi nội dung. Vui lòng thử lại.',
          timestamp: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })
        }]);
      }
    } catch (err: any) {
      setMessages(prev => [...prev, {
        id: 'ai-error-' + Date.now(),
        sender: 'ai',
        text: `⚠️ Không thể kết nối với máy chủ AI. Lỗi: ${err.message}`,
        timestamp: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })
      }]);
    } finally {
      setLoading(false);
    }
  };

  const templates = [
    {
      title: "Soạn quyết định khen thưởng",
      prompt: "Hãy soạn thảo một Quyết định của Hiệu trưởng về việc khen thưởng cho giáo viên Phạm Hồng Minh vì đã bồi dưỡng học sinh đạt giải Ba cuộc thi Trạng Nguyên Tiếng Việt cấp Thành phố năm học 2025-2026."
    },
    {
      title: "Lên kế hoạch công tác tuần",
      prompt: "Hãy soạn thảo dự thảo kế hoạch công tác tuần 40 (từ ngày 29/06/2026 đến 05/07/2026) cho một trường tiểu học bao gồm các hoạt động: nộp học bạ số khối 5, chấm chéo sổ sách, thanh tra nội bộ, họp hội đồng tuyển sinh lớp 1, tổng kết thi đua."
    },
    {
      title: "Giấy mời họp phụ huynh",
      prompt: "Soạn thảo một Giấy mời họp trang trọng gửi tới phụ huynh học sinh khối 5 tham gia buổi họp thảo luận về phương án xét tốt nghiệp tiểu học và định hướng tuyển sinh lớp 6."
    },
    {
      title: "Gợi ý nhận xét tiết dự giờ",
      prompt: "Hãy đưa ra 3 gợi ý nhận xét chi tiết, mang tính xây dựng cho tiết dạy dự giờ môn Toán tiểu học (về biểu đồ) đạt điểm Khá-Tốt nhưng học sinh còn thụ động trong việc làm bài nhóm."
    },
    {
      title: "Tóm tắt công văn nhanh",
      prompt: "Tóm tắt và chỉ ra các mốc thời gian, nhiệm vụ cốt lõi của công văn sau: 'Kế hoạch số 123/KH-PGDĐT yêu cầu các trường tiểu học xây dựng chi tiết kế hoạch dạy học bổ trợ hè trước ngày 05/07, phân công cụ thể giáo viên bồi dưỡng học sinh yếu kém và nộp danh sách về Phòng Giáo dục trước ngày 10/07.'"
    },
    {
      title: "Kiểm tra và sửa chính tả",
      prompt: "Hãy phát hiện và sửa các lỗi chính tả, lỗi dùng từ trong đoạn văn sau: 'Trường tiểu học nguyễn huệ đang chuẩn bị tốt cho hoạt động tuyên sinh lớp một. Các thày cô giáo đang tích cực tu sửa cơ sở vật chất phòng ốc để đón các em học sinh mới vào trường.'"
    }
  ];

  const clearChat = () => {
    setMessages([
      {
        id: 'm1',
        sender: 'ai',
        text: 'Hội thoại đã được làm mới. Hãy nhập yêu cầu của thầy/cô để bắt đầu nhé!',
        timestamp: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })
      }
    ]);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6" id="ai-assistant-root">
      
      {/* Left Column: Quick templates */}
      <div className="lg:col-span-1 space-y-4">
        <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="text-indigo-600 animate-pulse" size={18} />
            <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider">
              Mẫu yêu cầu nghiệp vụ
            </h3>
          </div>
          <p className="text-xs text-gray-500 mb-4">
            Chọn các mẫu được thiết kế sẵn cho hoạt động sư phạm và quản lý tiểu học để trợ lý AI soạn thảo nhanh chóng:
          </p>

          <div className="space-y-2.5">
            {templates.map((t, idx) => (
              <button
                key={idx}
                id={`ai-template-btn-${idx}`}
                onClick={() => handleSend(t.prompt)}
                disabled={loading}
                className="w-full text-left p-3 rounded-xl border border-gray-100 hover:border-indigo-100 hover:bg-indigo-50/40 transition text-xs flex items-start gap-2.5 group cursor-pointer"
              >
                <div className="p-1.5 bg-gray-50 group-hover:bg-indigo-50 text-gray-500 group-hover:text-indigo-600 rounded-lg mt-0.5 shrink-0">
                  <FileText size={14} />
                </div>
                <div className="flex-1 min-w-0">
                  <span className="font-bold text-gray-700 block truncate group-hover:text-indigo-900">{t.title}</span>
                  <span className="text-[10px] text-gray-400 block truncate mt-0.5">{t.prompt}</span>
                </div>
                <ChevronRight size={14} className="text-gray-300 group-hover:text-indigo-500 mt-2 shrink-0" />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Right Column: Dynamic Interactive AI Chatbox */}
      <div className="lg:col-span-2 flex flex-col h-[600px] bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden" id="ai-chatbox">
        {/* Chat header */}
        <div className="px-5 py-4 bg-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-indigo-500 rounded-xl text-white">
              <Sparkles size={18} id="ai-glowing-sparkle" />
            </div>
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-indigo-400">Trợ lý AI Quản Lý</h3>
              <h2 className="text-sm font-bold text-white mt-0.5">Hỗ trợ Soạn Thảo & Điều Hành Sư Phạm</h2>
            </div>
          </div>
          <button 
            onClick={clearChat}
            className="p-2 hover:bg-white/15 text-gray-400 hover:text-white rounded-xl transition cursor-pointer"
            title="Làm mới hội thoại"
            id="clear-chat-btn"
          >
            <Trash2 size={16} />
          </button>
        </div>

        {/* Chat message display area */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-slate-50/50">
          {messages.map((m) => (
            <div 
              key={m.id} 
              id={m.id}
              className={`flex flex-col ${m.sender === 'user' ? 'items-end' : 'items-start'}`}
            >
              <div className={`max-w-[85%] rounded-2xl px-4 py-3 text-xs leading-relaxed ${
                m.sender === 'user' 
                  ? 'bg-indigo-600 text-white rounded-tr-none shadow-sm' 
                  : 'bg-white text-gray-800 border border-gray-100 rounded-tl-none shadow-sm'
              }`}>
                {/* Format markdown newlines simply */}
                <div className="whitespace-pre-wrap">{m.text}</div>
                
                {/* Action panel inside AI responses */}
                {m.sender === 'ai' && (
                  <div className="mt-2.5 pt-2 border-t border-gray-100 flex items-center justify-between text-[10px] text-gray-400">
                    <span>{m.timestamp}</span>
                    <button
                      onClick={() => handleCopyText(m.text, m.id)}
                      className="hover:text-indigo-600 transition flex items-center gap-1 font-semibold cursor-pointer"
                    >
                      {copiedId === m.id ? (
                        <>
                          <Check size={11} className="text-emerald-600" />
                          <span>Đã copy!</span>
                        </>
                      ) : (
                        <>
                          <Copy size={11} />
                          <span>Sao chép kết quả</span>
                        </>
                      )}
                    </button>
                  </div>
                )}
                
                {m.sender === 'user' && (
                  <div className="text-right text-[10px] text-indigo-200 mt-1">
                    {m.timestamp}
                  </div>
                )}
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex items-start gap-2.5">
              <div className="bg-white border border-gray-100 rounded-2xl rounded-tl-none px-4 py-3 text-xs text-gray-500 shadow-sm flex items-center gap-3">
                <RefreshCw size={14} className="animate-spin text-indigo-600" />
                <span>Trợ lý AI đang soạn thảo nội dung chất lượng cao cho thầy/cô...</span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Chat input box */}
        <div className="p-4 border-t border-gray-100 bg-white">
          <form 
            onSubmit={(e) => { e.preventDefault(); handleSend(); }}
            className="flex items-center gap-2"
          >
            <input
              id="ai-chat-input-field"
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Nhập yêu cầu soạn quyết định, công văn, sửa lỗi..."
              className="flex-1 px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition text-xs text-gray-800"
              disabled={loading}
            />
            <button
              id="ai-chat-send-btn"
              type="submit"
              disabled={loading || !input.trim()}
              className="p-3 bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-100 text-white disabled:text-gray-400 rounded-xl transition cursor-pointer"
            >
              <Send size={16} />
            </button>
          </form>
          <p className="text-[10px] text-gray-400 mt-2 text-center">
            Mẹo: Sử dụng nút sao chép ở cuối phản hồi của AI để lấy văn bản mẫu hoàn chỉnh nộp lên BGH.
          </p>
        </div>

      </div>

    </div>
  );
}
