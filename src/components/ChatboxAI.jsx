import React, { useState, useEffect, useRef } from 'react';
import { RobotOutlined, CloseOutlined, SendOutlined, MessageOutlined } from '@ant-design/icons';
import './ChatboxAI.css';

const ChatboxAI = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { id: 1, text: 'Xin chào! Tôi là Trợ lý ảo SecureAI. Tôi có thể giúp gì cho bạn về giải pháp an ninh hôm nay?', isBot: true }
  ]);
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef(null);

  // Tự động cuộn xuống tin nhắn mới nhất
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages]);

  // Giả lập câu trả lời của AI dựa trên từ khóa người dùng nhập
  const getAIResponse = (userInput) => {
    const input = userInput.toLowerCase();
    if (input.includes('khóa') || input.includes('khoa')) {
      return 'SecureService hiện có các dòng khóa vân tay cao cấp của Xiaomi và Kaadas hỗ trợ mở khóa bằng vân tay, mật mã, thẻ từ và quản lý qua điện thoại. Bạn cần tìm dòng cho cửa gỗ hay cửa nhôm kính ạ?';
    }
    if (input.includes('camera') || input.includes('cam')) {
      return 'Chúng tôi cung cấp camera trong nhà xoay 360 độ (Imou Ranger) và camera ngoài trời chống nước có còi hú (Ezviz H8c). Tất cả đều tích hợp AI phát hiện người thông minh đó ạ!';
    }
    if (input.includes('giá') || input.includes('bao nhiêu') || input.includes('gia')) {
      return 'Dạ, giá sản phẩm bên em dao động từ 650.000đ (camera trong nhà) đến hơn 6 triệu đồng (khóa cửa vân tay kéo đẩy). Bạn có thể bấm vào mục "Sản phẩm" trên thanh menu để xem giá chi tiết nhé!';
    }
    if (input.includes('bảo hành') || input.includes('bao hanh')) {
      return 'Tất cả thiết bị an ninh tại SecureService đều được cam kết chính hãng 100% và bảo hành đổi mới lỗi kỹ thuật trong vòng 24 tháng tận nơi nha bạn.';
    }
    return 'Cảm ơn thông tin của bạn. Yêu cầu của bạn đã được ghi nhận, kỹ thuật viên SecureService sẽ liên hệ trực tiếp qua số điện thoại để tư vấn kỹ sâu hơn cho bạn trong giây lát nhé!';
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const userMessage = { id: Date.now(), text: inputValue, isBot: false };
    setMessages((prev) => [...prev, userMessage]);
    setInputValue('');

    // Chờ 1 giây để AI "suy nghĩ" rồi trả lời
    setTimeout(() => {
      const aiMessage = { id: Date.now() + 1, text: getAIResponse(userMessage.text), isBot: true };
      setMessages((prev) => [...prev, aiMessage]);
    }, 1000);
  };

  return (
    <div className="ai-chatbox-wrapper">
      {/* 1. NÚT BONG BÓNG TRÒN ĐỂ BẬT CHAT (NẰM GÓC MÀN HÌNH) */}
      {!isOpen && (
        <button className="chatbox-toggle-badge" onClick={() => setIsOpen(true)}>
          <MessageOutlined className="toggle-icon" />
          <span className="badge-pulse"></span>
        </button>
      )}

      {/* 2. KHUNG CỬA SỔ CHATBOX */}
      {isOpen && (
        <div className="chatbox-window">
          {/* Header thanh Chat */}
          <div className="chatbox-header">
            <div className="header-bot-info">
              <RobotOutlined className="bot-avatar-icon" />
              <div>
                <h4>SecureAI Assistant</h4>
                <p><span className="online-dot"></span>Trực tuyến</p>
              </div>
            </div>
            <button className="close-chat-btn" onClick={() => setIsOpen(false)}>
              <CloseOutlined />
            </button>
          </div>

          {/* Vùng hiển thị nội dung tin nhắn */}
          <div className="chatbox-messages-body">
            {messages.map((msg) => (
              <div key={msg.id} className={`chat-message-row ${msg.isBot ? 'bot-align' : 'user-align'}`}>
                {msg.isBot && <RobotOutlined className="msg-bot-avatar" />}
                <div className="message-bubble">
                  {msg.text}
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Ô nhập nội dung tin nhắn gửi đi */}
          <form className="chatbox-input-footer" onSubmit={handleSendMessage}>
            <input 
              type="text" 
              placeholder="Hỏi về camera, khóa vân tay, giá cả..." 
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
            />
            <button type="submit" className="send-msg-btn">
              <SendOutlined />
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

export default ChatboxAI;