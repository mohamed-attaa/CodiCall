// About.jsx
import React from "react";
import { 
  FaEye, FaLightbulb, FaHandshake, FaChartLine, 
   FaShieldAlt, FaUsers, FaHeartbeat,
   FaArrowRight, 
} from "react-icons/fa";
import { TbTarget } from "react-icons/tb";
import './About.css';




















const About = () => {
  // Company Values Data
  const values = [
    { id: 1, icon: <FaShieldAlt />, title: "الاحترافية", description: "نلتزم بأعلى معايير الجودة في كل ما نقدمه", color: "#0E74AB" },
    { id: 2, icon: <FaLightbulb />, title: "الابتكار", description: "نطور حلولاً ذكية تواكب التغيرات السريعة في السوق", color: "#0E74AB" },
    { id: 3, icon: <FaHandshake />, title: "الشفافية", description: "نؤمن بالوضوح والثقة في جميع تعاملاتنا", color: "#0E74AB" },
    { id: 4, icon: <FaChartLine />, title: "النتائج", description: "نركز على تحقيق نتائج حقيقية وقابلة للقياس", color: "#0E74AB" },
    { id: 5, icon: <FaUsers />, title: "الشراكة", description: "ننجح عندما ينجح عملاؤنا، لذلك نبني علاقات طويلة المدى", color: "#0E74AB" }
  ];

  const handleLearnMore = () => {
    alert("مرحباً بك! سيتم نقلك إلى صفحة الخدمات");
  };

  const handleContactUs = () => {
    alert("جاري تحويلك إلى صفحة التواصل");
  };

  const handleValueClick = (title) => {
    alert(`قيمتنا: ${title}`);
  };

  return (
    <>
      

      {/* Hero Section */}
      <section className="about-hero">
        <div className="hero-content">
          <div className="hero-badge">
            <FaHeartbeat /> من نحن
          </div>
          <h1>
            شريكك الرقمي <span>للتميز الطبي</span>
          </h1>
          <p>
            نُمكّن المؤسسات الصحية من تحقيق نمو حقيقي في عصر التحول الرقمي من خلال حلول متكاملة وتقنيات ذكية
          </p>
          <div className="hero-buttons">
            <button className="btn-primary" onClick={handleLearnMore}>اكتشف خدماتنا</button>
            <button className="btn-secondary" onClick={handleContactUs}>تواصل معنا</button>
          </div>
        </div>
      </section>

      {/* Company Description */}
      <section className="company-desc">
        <div className="container">
          <div className="desc-grid">
            <div className="desc-content">
              <h2>نبذة عن الشركة</h2>
              <p>
                نحن شركة متخصصة في تقديم حلول رقمية متكاملة للقطاع الطبي، نعمل على تمكين المؤسسات الصحية من تحقيق نمو حقيقي في عصر التحول الرقمي.
              </p>
              <p>
                نساعد العيادات، المراكز الطبية، والمستشفيات على تطوير أعمالها من خلال دمج التكنولوجيا الذكية مع استراتيجيات تسويقية فعّالة وأنظمة تشغيل متطورة. كل ما نقدمه مبني على فهم عميق لطبيعة السوق الطبي واحتياجات المرضى، بهدف تحسين الأداء وخلق تجربة صحية أكثر كفاءة واحترافية.
              </p>
              <p>
                نؤمن أن النجاح في المجال الطبي اليوم لا يعتمد فقط على جودة الخدمة، بل على القدرة على الإدارة الذكية، والوصول الصحيح للمرضى، وبناء حضور رقمي قوي ومستدام.
              </p>
              <div className="desc-stats">
                <div className="stat-item">
                  <div className="stat-label">أحدث التقنيات</div>
                </div>
                <div className="stat-item">
                  <div className="stat-label">خبراء متخصصين</div>
                </div>
              </div>
            </div>
            <div className="desc-image">
              <img 
                src="https://media.istockphoto.com/id/904426602/photo/medical-technology-and-communication-network-concept.jpg?s=1024x1024&w=is&k=20&c=jSa0DQ40gxp4YG88QxVEUwKNgJlsnUi29BV_rQNE0jU=" 
                alt="Medical Technology"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="vision-mission">
        <div className="container">
          <div className="vm-grid">
            <div className="vm-card">
              <div className="vm-icon">
                <FaEye />
              </div>
              <h3>رؤيتنا</h3>
              <p>
                أن نكون الشريك الرقمي الأول للقطاع الطبي في المنطقة، من خلال تقديم حلول مبتكرة تساهم في تطوير منظومة الرعاية الصحية ورفع كفاءتها.
              </p>
            </div>
            <div className="vm-card">
              <div className="vm-icon">
                <TbTarget />
              </div>
              <h3>رسالتنا</h3>
              <p>
                تمكين مقدمي الخدمات الطبية من النمو والتوسع عبر حلول رقمية وتسويقية متكاملة، تساعدهم على تحسين الأداء، زيادة عدد المرضى، وبناء أنظمة عمل أكثر تنظيمًا واحترافية.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="values-section">
        <h2 className="section-title">قيمنا</h2>
        <div className="values-grid">
          {values.map((value) => (
            <div 
              key={value.id} 
              className="value-card"
              onClick={() => handleValueClick(value.title)}
            >
              <div className="value-icon" style={{ color: value.color }}>
                {value.icon}
              </div>
              <h3>{value.title}</h3>
              <p>{value.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-card">
          <h3>هل تريد تطوير أعمالك الطبية؟</h3>
          <p>
            تواصل مع فريقنا اليوم للحصول على استشارة مجانية واكتشف كيف يمكننا مساعدتك في تحقيق أهدافك
          </p>
          <button className="btn-primary" onClick={handleContactUs}>
            تواصل معنا الآن <FaArrowRight style={{ marginRight: "8px" }} />
          </button>
        </div>
      </section>
      {/* Fixed WhatsApp Icon */}

    </>
  );
};

export default About;