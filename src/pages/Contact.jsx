import React from 'react';

function Contact() {
  return (
    <div style={{ padding: '20px' }}>
      <h1>Trang Liên Hệ</h1>
      <p>Bạn có thể liên hệ với chúng tôi qua form dưới đây hoặc qua email.</p>
      
      <form>
        <div style={{ marginBottom: '10px' }}>
          <label>Email của bạn: </label>
          <input type="email" />
        </div>
        <div style={{ marginBottom: '10px' }}>
          <label>Nội dung: </label>
          <textarea />
        </div>
        <button type="submit">Gửi</button>
      </form>
    </div>
  );
}

export default Contact;