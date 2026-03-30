// Contact.jsx
import React, { useState } from 'react';
import { 
  FaWhatsapp, 
  FaPhone, 
  FaEnvelope, 
  FaPaperPlane, 
  FaMapMarkerAlt, 
  FaClock, 
  FaCheckCircle,
  FaRobot
} from 'react-icons/fa';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const [chatMessage, setChatMessage] = useState('');
  const [chatResponse, setChatResponse] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
      });
      setTimeout(() => setSubmitSuccess(false), 3000);
    }, 1500);
  };

  const handleChatSubmit = (e) => {
    e.preventDefault();
    if (!chatMessage.trim()) return;

    let response = '';
    const msg = chatMessage.toLowerCase();

    if (msg.includes('موعد') || msg.includes('حجز')) {
      response = '📅 يمكنك حجز موعد عبر الضغط على أيقونة الواتساب أو الاتصال بنا على الرقم الموحد.';
    } else if (msg.includes('سيستم') || msg.includes('نظام') || msg.includes('ادارة')) {
      response = '💻 نظام MedSolutions يدعم إدارة العيادات والمواعيد والفواتير بكل سهولة.';
    } else if (msg.includes('تسويق') || msg.includes('عروض') || msg.includes('اعلانات')) {
      response = '📢 لدينا خطط تسويقية متكاملة للمراكز الطبية. تواصل مع فريق المبيعات لمزيد من التفاصيل.';
    } else if (msg.includes('دفع') || msg.includes('تقسيط') || msg.includes('سعر')) {
      response = '💰 نوفر خطط دفع مرنة وتقسيط ميسر. تواصل مع خدمة العملاء لمعرفة التفاصيل.';
    } else if (msg.includes('موقع') || msg.includes('تصميم')) {
      response = '🌐 نقدم تصميم مواقع احترافية للعيادات والمستشفيات مع أحدث التقنيات.';
    } else if (msg.includes('تطبيق') || msg.includes('موبايل')) {
      response = '📱 لدينا تطبيقات ذكية للمرضى والأطباء لتسهيل التواصل والمتابعة.';
    } else {
      response = '🤖 شكراً لتواصلك! الرجاء توضيح سؤالك أكثر أو التواصل عبر واتساب للحصول على رد سريع.';
    }

    setChatResponse(response);
    setChatMessage('');
    setTimeout(() => setChatResponse(''), 8000);
  };

  const contactInfo = [
    { icon: <FaPhone />, title: "اتصل بنا", info: "+20 123 456 7890", link: "tel:+201234567890" },
    { icon: <FaWhatsapp />, title: "واتساب", info: "+20 123 456 7890", link: "https://wa.me/201234567890" },
    { icon: <FaEnvelope />, title: "البريد الإلكتروني", info: "info@medsolutions.com", link: "mailto:info@medsolutions.com" },
    { icon: <FaMapMarkerAlt />, title: "موقعنا", info: "مصر، القاهرة", link: "#" }
  ];

  return (
    <div className="contact-page" dir="rtl">

      {/* Fixed WhatsApp Button */}
      <a 
        href="https://wa.me/201234567890?text=%D8%A7%D9%84%D8%B3%D9%84%D8%A7%D9%85%20%D8%B9%D9%84%D9%8A%D9%83%D9%85%20%D8%A3%D8%AD%D8%AA%D8%A7%D8%AC%20%D8%A7%D8%B3%D8%D8%B4%D8%A7%D8%B1%D8%A9"
        className="whatsapp-fixed"
        target="_blank"
        rel="noopener noreferrer"
      >
        <FaRobot />
      </a>

      <div className="contact-container">
        {/* Header */}
        <div className="contact-header">
          <h1>تواصل معنا</h1>
          <p>نسعد بتواصلك معنا! فريقنا جاهز للرد على استفساراتك</p>
        </div>

        {/* Contact Grid */}
        <div className="contact-grid">

          {/* Contact Info Section */}
          <div className="contact-info-section">
            <h2 className="section-title">معلومات التواصل</h2>
            <div className="info-cards">
              {contactInfo.map((item, index) => (
                <a key={index} href={item.link} className="info-card" target={item.link.startsWith('http') ? "_blank" : "_self"} rel="noopener noreferrer">
                  <div className="info-icon">{item.icon}</div>
                  <div className="info-content">
                    <h3>{item.title}</h3>
                    <p>{item.info}</p>
                  </div>
                </a>
              ))}
            </div>

            {/* Working Hours */}
            <div className="info-card info-card-hours">
              <div className="info-icon"><FaClock /></div>
              <div className="info-content">
                <h3>ساعات العمل</h3>
                <p>السبت - الخميس: 9ص - 9م</p>
              </div>
            </div>

          </div> {/* <-- إغلاق contact-info-section */}

          {/* Contact Form Section */}
          <div className="contact-form-section">
            <h2 className="section-title">أرسل لنا رسالة</h2>
            {submitSuccess && (
              <div className="success-message">
                <FaCheckCircle />
                <span>تم الإرسال بنجاح!</span>
              </div>
            )}
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <input type="text" name="name" placeholder="الاسم الكامل" value={formData.name} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <input type="email" name="email" placeholder="البريد الإلكتروني" value={formData.email} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <input type="tel" name="phone" placeholder="رقم الهاتف" value={formData.phone} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <select name="subject" value={formData.subject} onChange={handleChange} required>
                  <option value="">اختر الموضوع</option>
                  <option value="استفسار">استفسار عام</option>
                  <option value="خدمة">طلب خدمة</option>
                  <option value="شكوى">شكوى أو اقتراح</option>
                </select>
              </div>
              <div className="form-group">
                <textarea name="message" placeholder="رسالتك..." value={formData.message} onChange={handleChange} required></textarea>
              </div>
              <button type="submit" className="submit-btn" disabled={isSubmitting}>
                {isSubmitting ? 'جاري الإرسال...' : <>إرسال <FaPaperPlane /></>}
              </button>
            </form>
          </div>

        </div> {/* <-- إغلاق contact-grid */}

        {/* Chatbot Section */}
        <div className="chatbot-section">
          <div className="chatbot-card">
            <div className="chatbot-header">
              <FaRobot className="chatbot-icon" />
              <h3>شات بوت MedSolutions الذكي</h3>
            </div>
            <p>اسألني أي حاجة عن خدماتنا الطبية أو خطط الدفع</p>

            {chatResponse && (
              <div className="chat-response">
                <FaRobot className="chatbot-icon-small" />
                <p>{chatResponse}</p>
              </div>
            )}

            <form onSubmit={handleChatSubmit} className="chat-form">
              <input
                type="text"
                value={chatMessage}
                onChange={(e) => setChatMessage(e.target.value)}
                placeholder="اكتب سؤالك هنا..."
                className="chat-input"
              />
              <button type="submit" className="chat-send">
                <FaPaperPlane /> إرسال
              </button>
            </form>
          </div>
        </div>

        {/* Map Section */}
        <div className="map-section">
          <div className="map-placeholder">
            <p>📍 القاهرة، مصر - برج النيل، الدور 15</p>
          </div>
        </div>

      </div> {/* <-- إغلاق contact-container */}

    </div>
  );
};

export default Contact;