// pages/Contact.jsx
import React, { useState, useContext } from 'react';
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
import { LanguageContext } from '../context/LanguageContext';

// ========== API CONFIGURATION ==========
// استخدام الرابط المطلوب مباشرة
const API_BASE_URL = 'https://your-fake-baseurl.com';
// ========================================

const Contact = () => {
  const { language, toggleLanguage } = useContext(LanguageContext);

  const translations = {
    ar: {
      headerTitle: "تواصل معنا",
      headerDesc: "نسعد بتواصلك معنا! فريقنا جاهز للرد على استفساراتك",
      contactInfoTitle: "معلومات التواصل",
      workingHoursTitle: "ساعات العمل",
      workingHours: "السبت - الخميس: 9ص - 9م",
      formTitle: "أرسل لنا رسالة",
      formPlaceholders: {
        name: "الاسم الكامل",
        email: "البريد الإلكتروني",
        phone: "رقم الهاتف",
        subject: "اختر الموضوع",
        message: "رسالتك..."
      },
      subjectOptions: {
        inquiry: "استفسار عام",
        service: "طلب خدمة",
        complaint: "شكوى أو اقتراح",
        support: "دعم فني"
      },
      submitBtn: "إرسال",
      submitting: "جاري الإرسال...",
      successMsg: "تم الإرسال بنجاح!",
      chatBotTitle: "شات بوت CodiCal الذكي",
      chatBotDesc: "اسألني أي حاجة عن خدماتنا الطبية أو خطط الدفع",
      chatInputPlaceholder: "اكتب سؤالك هنا...",
      chatSendBtn: "إرسال",
      contactInfo: [
        { icon: <FaPhone />, title: "اتصل بنا", info: "+201037334294", link: "tel:+201037334294" },
        { icon: <FaWhatsapp />, title: "واتساب", info: "+201037334294", link: "https://wa.me/201037334294" },
        { icon: <FaEnvelope />, title: "البريد الإلكتروني", info: "Support@codicalcompany.com", link: "mailto:Support@codicalcompany.com" },
        { icon: <FaMapMarkerAlt />, title: "موقعنا", info: "الغردقة، مصر", link: "#" }
      ]
    },
    en: {
      headerTitle: "Contact Us",
      headerDesc: "We are happy to hear from you! Our team is ready to answer your inquiries",
      contactInfoTitle: "Contact Information",
      workingHoursTitle: "Working Hours",
      workingHours: "Sat - Thu: 9AM - 9PM",
      formTitle: "Send Us a Message",
      formPlaceholders: {
        name: "Full Name",
        email: "Email",
        phone: "Phone",
        subject: "Select Subject",
        message: "Your Message..."
      },
      subjectOptions: {
        inquiry: "General Inquiry",
        service: "Service Request",
        complaint: "Complaint or Suggestion",
        support: "Technical Support"
      },
      submitBtn: "Send",
      submitting: "Sending...",
      successMsg: "Message sent successfully!",
      chatBotTitle: "CodiCal Smart Chatbot",
      chatBotDesc: "Ask me anything about our medical services or payment plans",
      chatInputPlaceholder: "Type your question here...",
      chatSendBtn: "Send",
      contactInfo: [
        { icon: <FaPhone />, title: "Call Us", info: "+201037334294", link: "tel:+201037334294" },
        { icon: <FaWhatsapp />, title: "WhatsApp", info: "+201037334294", link: "https://wa.me/201037334294" },
        { icon: <FaEnvelope />, title: "Email", info: "Support@codicalcompany.com", link: "mailto:Support@codicalcompany.com" },
        { icon: <FaMapMarkerAlt />, title: "Location", info: "Hurghada, Egypt", link: "#" }
      ]
    }
  };

  const current = translations[language];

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
  const [submitError, setSubmitError] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // إرسال البيانات إلى الـ API الخلفي
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError(false);
    setSubmitSuccess(false);

    // تحويل subject إلى قيمة مناسبة للـ API
    let subjectValue = formData.subject;
    if (subjectValue === 'inquiry') subjectValue = 'General Inquiry';
    else if (subjectValue === 'service') subjectValue = 'Service Request';
    else if (subjectValue === 'complaint') subjectValue = 'Complaint or Suggestion';
    else if (subjectValue === 'support') subjectValue = 'Technical Support';

    const payload = {
      fullName: formData.name,
      email: formData.email,
      phone: formData.phone,
      subject: subjectValue,
      message: formData.message
    };

    try {
      const response = await fetch(`${API_BASE_URL}/Contact/send`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || 'Failed to send message');
      }

      setSubmitSuccess(true);
      // إعادة تعيين النموذج
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
      setTimeout(() => setSubmitSuccess(false), 5000);
    } catch (error) {
      console.error('API Error:', error);
      setSubmitError(true);
      setTimeout(() => setSubmitError(false), 5000);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChatSubmit = (e) => {
    e.preventDefault();
    if (!chatMessage.trim()) return;

    let response = '';
    const msg = chatMessage.toLowerCase();

    if (msg.includes('موعد') || msg.includes('حجز') || msg.includes('appointment')) {
      response = language === 'ar' 
        ? '📅 يمكنك حجز موعد عبر الضغط على أيقونة الواتساب أو الاتصال بنا على الرقم +201037334294.'
        : '📅 You can book an appointment via WhatsApp or call us at +201037334294.';
    } else if (msg.includes('سيستم') || msg.includes('نظام') || msg.includes('ادارة') || msg.includes('system')) {
      response = language === 'ar'
        ? '💻 نظام CodiCal يدعم إدارة العيادات والمواعيد والفواتير بكل سهولة.'
        : '💻 CodiCal system supports clinics, appointments, and invoicing management easily.';
    } else if (msg.includes('تسويق') || msg.includes('عروض') || msg.includes('اعلانات') || msg.includes('marketing')) {
      response = language === 'ar'
        ? '📢 لدينا خطط تسويقية متكاملة للمراكز الطبية. تواصل مع فريق المبيعات لمزيد من التفاصيل.'
        : '📢 We have integrated marketing plans for medical centers. Contact our sales team for details.';
    } else if (msg.includes('دفع') || msg.includes('تقسيط') || msg.includes('سعر') || msg.includes('payment')) {
      response = language === 'ar'
        ? '💰 نوفر خطط دفع مرنة وتقسيط ميسر. تواصل مع خدمة العملاء لمعرفة التفاصيل.'
        : '💰 We offer flexible payment plans and easy installments. Contact customer service.';
    } else if (msg.includes('موقع') || msg.includes('تصميم') || msg.includes('website')) {
      response = language === 'ar'
        ? '🌐 نقدم تصميم مواقع احترافية للعيادات والمستشفيات مع أحدث التقنيات.'
        : '🌐 We offer professional website design for clinics and hospitals with modern technologies.';
    } else if (msg.includes('تطبيق') || msg.includes('موبايل') || msg.includes('app')) {
      response = language === 'ar'
        ? '📱 لدينا تطبيقات ذكية للمرضى والأطباء لتسهيل التواصل والمتابعة.'
        : '📱 We have smart apps for patients and doctors to facilitate communication and follow-up.';
    } else {
      response = language === 'ar'
        ? '🤖 شكراً لتواصلك! الرجاء توضيح سؤالك أكثر أو التواصل عبر واتساب +201037334294 للحصول على رد سريع.'
        : '🤖 Thank you for reaching out! Please clarify your question or contact us on WhatsApp +201037334294 for a quick reply.';
    }

    setChatResponse(response);
    setChatMessage('');
    setTimeout(() => setChatResponse(''), 10000);
  };

  return (
    <div className="contact-page" dir={language === "ar" ? "rtl" : "ltr"}>
      {/* Language Toggle */}
      <button className="lang-toggle" onClick={toggleLanguage}>
        {language === "ar" ? "EN" : "AR"}
      </button>

      {/* Fixed WhatsApp Button with correct number */}
      <a 
        href="https://wa.me/201037334294?text=السلام%20عليكم%20أحتاج%20استشارة"
        className="whatsapp-fixed"
        target="_blank"
        rel="noopener noreferrer"
      >
        <FaWhatsapp />
      </a>

      <div className="contact-container">
        {/* Header */}
        <div className="contact-header">
          <h1>{current.headerTitle}</h1>
          <p>{current.headerDesc}</p>
        </div>

        {/* Contact Grid */}
        <div className="contact-grid">
          {/* Contact Info Section */}
          <div className="contact-info-section">
            <h2 className="section-title">{current.contactInfoTitle}</h2>
            <div className="info-cards">
              {current.contactInfo.map((item, index) => (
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
                <h3>{current.workingHoursTitle}</h3>
                <p>{current.workingHours}</p>
              </div>
            </div>
          </div>

          {/* Contact Form Section */}
          <div className="contact-form-section">
            <h2 className="section-title">{current.formTitle}</h2>
            {submitSuccess && (
              <div className="success-message">
                <FaCheckCircle />
                <span>{current.successMsg}</span>
              </div>
            )}
            {submitError && (
              <div className="error-message">
                <span>❌ {language === 'ar' ? 'فشل الإرسال. حاول مرة أخرى أو تواصل عبر واتساب' : 'Failed to send. Please try again or contact us via WhatsApp.'}</span>
              </div>
            )}
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <input type="text" name="name" placeholder={current.formPlaceholders.name} value={formData.name} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <input type="email" name="email" placeholder={current.formPlaceholders.email} value={formData.email} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <input type="tel" name="phone" placeholder={current.formPlaceholders.phone} value={formData.phone} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <select name="subject" value={formData.subject} onChange={handleChange} required>
                  <option value="">{current.formPlaceholders.subject}</option>
                  <option value="inquiry">{current.subjectOptions.inquiry}</option>
                  <option value="service">{current.subjectOptions.service}</option>
                  <option value="complaint">{current.subjectOptions.complaint}</option>
                  <option value="support">{current.subjectOptions.support}</option>
                </select>
              </div>
              <div className="form-group">
                <textarea name="message" placeholder={current.formPlaceholders.message} value={formData.message} onChange={handleChange} required></textarea>
              </div>
              <button type="submit" className="submit-btn" disabled={isSubmitting}>
                {isSubmitting ? current.submitting : <>{current.submitBtn} <FaPaperPlane /></>}
              </button>
            </form>
          </div>
        </div>

        {/* Chatbot Section */}
        <div className="chatbot-section">
          <div className="chatbot-card">
            <div className="chatbot-header">
              <FaRobot className="chatbot-icon" />
              <h3>{current.chatBotTitle}</h3>
            </div>
            <p>{current.chatBotDesc}</p>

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
                placeholder={current.chatInputPlaceholder}
                className="chat-input"
              />
              <button type="submit" className="chat-send">
                <FaPaperPlane /> {current.chatSendBtn}
              </button>
            </form>
          </div>
        </div>

        {/* Map Section */}
        <div className="map-section">
          <div className="map-placeholder">
            <p>📍 Hurghada, Egypt - CodiCal HQ</p>
          </div>
        </div>
      </div>
    </div>
  );
};
     
export default Contact;