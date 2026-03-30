// Home.jsx
import React, { useEffect, useState } from "react";
import './Home.css';
import { 
  FaBullhorn, FaClipboardList, FaLaptopCode, FaStethoscope, 
  FaCalendarCheck, FaChartLine, FaCogs, FaHeadset, FaPaintBrush,
  FaExternalLinkAlt, FaHospital, FaChartBar,
  FaDatabase, 
} from "react-icons/fa";

const Home = () => {
  // Hero Slider Images
  const images = [
    "https://plus.unsplash.com/premium_photo-1681843129112-f7d11a2f17e3?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    "https://images.unsplash.com/photo-1762237798221-a298c91e18a3?q=80&w=564&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    "https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=580&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    
  ];
  
  const [current, setCurrent] = useState(0);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(interval);
  }, );

  // Services Data
  const services = [
    { id: 1, icon: <FaBullhorn />, title: "تسويق رقمي طبي", description: "حملات إعلانية للوصول لمرضى جدد", color: "#0E74AB" },
    { id: 2, icon: <FaClipboardList />, title: "حلول إدارة الحجوزات", description: "إدارة الحجوزات والمرضى بسهولة", color: "#0E74AB" },
    { id: 3, icon: <FaLaptopCode />, title: "تطوير مواقع احترافية", description: "تصميم وبرمجة مواقع لعياداتك", color: "#0E74AB" },
    { id: 4, icon: <FaStethoscope />, title: "استشارات طبية", description: "منصة متكاملة للاستشارات بالفيديو", color: "#0E74AB" },
    { id: 5, icon: <FaCalendarCheck />, title: "نظام مواعيد ذكي", description: "جدولة ذكية مع تنبيهات آلية", color: "#0E74AB" },
    { id: 6, icon: <FaChartLine />, title: "تحليلات طبية متقدمة", description: "ذكاء اصطناعي لتحسين الأداء", color: "#0E74AB" }
  ];

  // Why Choose Us Data
  const whyChooseUs = [
    { id: 1, icon: <FaCogs />, title: "حلول مخصصة", description: "نقدم حلول حسب متطلباتك", color: "#0E74AB" },
    { id: 2, icon: <FaHeadset />, title: "دعم فني مستمر", description: "فريق دعم جاهز 24/7", color: "#0E74AB" },
    { id: 3, icon: <FaPaintBrush />, title: "تصميم احترافي", description: "تصميم سريع وجذاب", color: "#0E74AB" },
    { id: 4, icon: <FaStethoscope />, title: "خبرة طبية", description: "خبرة واسعة في المجال الطبي", color: "#0E74AB" }
  ];

  // Portfolio Data with Appropriate Images
  const projects = [
    {
      id: 1, 
      title: "نظام تحليلات البيانات", 
      category: "تحليلات",
      description: "لوحة تحكم متقدمة لتحليل أداء العيادات والمستشفيات مع تقارير لحظية",
      image: "https://plus.unsplash.com/premium_photo-1726848121953-354d20f7f522?q=80&w=802&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      icon: <FaChartBar />, 
      tags: ["البرمجه والتطوير"]
    },
    {
      id: 2, 
      title: "بوابة التقارير الطبية", 
      category: "تقارير",
      description: "نظام متكامل لإدارة وتوليد التقارير الطبية والإحصاءات الدقيقة",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1600&auto=format&fit=crop",
      icon: <FaDatabase />, 
      tags: ["البرمجه والتطوير"]
    },
    {
      id: 3, 
      title: "نظام إدارة المحتوى", 
      category: "مواقع",
      description: "موقع إلكتروني متكامل لإدارة المحتوى الطبي والخدمات",
      image: "https://images.unsplash.com/photo-1547658719-da2b51169166?q=80&w=1600&auto=format&fit=crop",
      icon: <FaLaptopCode />, 
      tags: ["البرمجه والتطوير"]
    },
    {
      id: 4, 
      title: "لوحة تحكم المستشفى", 
      category: "لوحات تحكم",
      description: "نظام إدارة متكامل مع لوحات تحكم تفاعلية وتقارير فورية",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1600&auto=format&fit=crop",
      icon: <FaChartBar />, 
      tags: ["البرمجه والتطوير"]
    },
    {
      id: 5, 
      title: "موقع عيادة متخصصة", 
      category: "مواقع",
      description: "موقع احترافي لعيادة طبية مع نظام حجز إلكتروني",
      image: "https://media.istockphoto.com/id/1463017783/photo/online-payment-platform-for-modish-money-transfer.jpg?s=1024x1024&w=is&k=20&c=z6b0NyN8qiRDS1BHVQw7HU-24Ii6mFSqtpv2an_jGqQ=",
      icon: <FaHospital />, 
      tags: ["البرمجه والتطوير"]
    },
    {
      id: 6, 
      title: "نظام تحليل الأداء", 
      category: "تحليلات",
      description: "تحليل أداء الأطباء والمرضى مع تقارير متقدمة",
      image: "https://media.istockphoto.com/id/2185857328/photo/businessman-is-using-a-pen-to-write-data-analysis.jpg?s=1024x1024&w=is&k=20&c=-FCogu0v4PmYWpNihCzrCtEwYZUb1ZQYzFO49c_IbIo=",
      icon: <FaChartLine />, 
      tags: ["البرمجه والتطوير"]
    },
    {
      id: 7, 
      title: "بوابة التقارير الذكية", 
      category: "تقارير",
      description: "تقارير آلية ذكية مع إشعارات وتنبيهات فورية",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1600&auto=format&fit=crop",
      icon: <FaDatabase />, 
      tags: ["البرمجه والتطوير"]
    },
    {
      id: 8, 
      title: "منصة الخدمات الطبية", 
      category: "مواقع",
      description: "موقع شامل للخدمات الطبية مع نظام استشارات عن بعد",
      image: "https://media.istockphoto.com/id/628612368/photo/human-hand-touching-medical-button-on-screen.jpg?s=1024x1024&w=is&k=20&c=Xn4_EFDtYS6MvIMo3sFnQE2dPCJZimPqENJO81TVeHE=",
      icon: <FaStethoscope />, 
      tags: ["البرمجه والتطوير"]
    }
  ];






  const categories = [
    { id: "all", name: "الكل" },
    { id: "تحليلات", name: "تحليلات" },
    { id: "تقارير", name: "تقارير" },
    { id: "مواقع", name: "مواقع" },
    { id: "لوحات تحكم", name: "لوحات تحكم" }
  ];

  const filteredProjects = filter === "all" ? projects : projects.filter(p => p.category === filter);

  // Button Handlers
 

  const handleOurServices = () => {
    alert("جاري تحميل خدماتنا المميزة...");
    const servicesSection = document.querySelector('.services-section');
    if (servicesSection) {
      servicesSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleWhatsAppClick = () => {
    window.open("https://wa.me/201234567890", "_blank");
  };

  const handleViewAllProjects = () => {
    alert("سيتم عرض جميع المشاريع قريباً");
    setFilter("all");
  };

 

  const handleServiceClick = (serviceTitle) => {
    alert(`جاري تحميل صفحة خدمة: ${serviceTitle}`);
  };

  const handleWhyChooseUsClick = (itemTitle) => {
    alert(`معلومات عن: ${itemTitle}`);
  };

  return (
    <>
      
      

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-slider">
          {images.map((img, index) => (
            <img 
              key={index} 
              src={img} 
              alt={`Medical ${index + 1}`} 
              className={index === current ? "active" : ""} 
            />
          ))}
        </div>
        <div className="hero-overlay">
          <h1>
       <span>حلول طبية متقدمة لعملك</span>
          </h1>
          <p>
            نُمكّن مقدمي الرعاية الصحية من تقديم خدمات متميزة من خلال أحدث التقنيات والأنظمة الذكية
          </p>
          <div className="hero-buttons">
            <button className="btn-secondary" onClick={handleOurServices}>خدماتنا</button>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="services-section">
        <h2 className="services-title">خدماتنا المميزة</h2>
        <div className="services-grid">
          {services.map((service) => (
            <div 
              key={service.id} 
              className="service-card"
              onClick={() => handleServiceClick(service.title)}
            >
              <div style={{ color: service.color }}>{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="why-section">
        <h2 className="why-title">ليه تختارنا</h2>
        <div className="why-grid">
          {whyChooseUs.map((item) => (
            <div 
              key={item.id} 
              className="why-card"
              onClick={() => handleWhyChooseUsClick(item.title)}
            >
              <div style={{ color: item.color }}>{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Portfolio Section */}
      <section className="portfolio-section">
        <div className="portfolio-header">
          <h2 className="portfolio-title">نماذج أعمالنا</h2>
          <p className="portfolio-subtitle">
            نقدم حلولاً رقمية مبتكرة للمؤسسات الطبية، شاهد نماذج من أعمالنا المتميزة
          </p>
        </div>
        <div className="portfolio-filters">
          {categories.map((cat) => (
            <button
              key={cat.id}
              className={`filter-btn ${filter === cat.id ? "active" : ""}`}
              onClick={() => setFilter(cat.id)}
            >
              {cat.name}
            </button>
          ))}
        </div>
        <div className="portfolio-grid">
          {filteredProjects.map((project) => (
            <div key={project.id} className="portfolio-card">
              <div className="card-image">
                <img src={project.image} alt={project.title} />
              </div>
              <div className="card-content">
                <div className="card-header">
                  <div className="card-icon">{project.icon}</div>
                  <h3 className="card-title">{project.title}</h3>
                </div>
                <p className="card-description">{project.description}</p>
                <div className="card-tags">
                  {project.tags.map((tag, idx) => (
                    <span key={idx} className="tag">{tag}</span>
                  ))}
                </div>
                <div className="card-footer">
                  <span className="project-category">{project.category}</span>
                
                 
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="view-all">
          <button className="view-all-btn" onClick={handleViewAllProjects}>
            شوف كل الأعمال <FaExternalLinkAlt />
          </button>
        </div>
      </section>

      {/* Fixed WhatsApp Icon */}
     <div className="whatsapp-float" onClick={handleWhatsAppClick}>
  <span style={{ fontSize: "50px" }}>🤖</span>
  <div className="whatsapp-tooltip">تواصل مع البوت</div>
</div>
    </>
  );
};

export default Home;