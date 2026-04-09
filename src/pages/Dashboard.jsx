// SmartDashboard.jsx - Fully Integrated with All API Endpoints (No Syntax Errors)
import React, { useState, useEffect } from "react";
import {
  FaCheckCircle,
  FaClock,
  FaTimesCircle,
  FaBell,
  FaTasks,
  FaCreditCard,
  FaChartLine,
  FaWallet,
  FaFileInvoice,
  FaSyncAlt,
  FaExclamationTriangle,
  FaSpinner,
  FaRegCheckCircle,
  FaShieldAlt,
  FaDownload,
  FaEye,
  FaArrowRight,
  FaCrown,
  FaPlus,
  FaTrash,
  FaEdit,
  FaEnvelope,
} from "react-icons/fa";
import { MdPendingActions, MdOutlineUpgrade, MdRefresh, MdWarning, MdPayment } from "react-icons/md";

// ------------------------ API HELPER ------------------------
const API_BASE = "https://your-fake-baseurl.com";

const apiRequest = async (endpoint, method = "GET", body = null, token = null) => {
  const headers = {
    "Content-Type": "application/json",
  };
  if (token) headers["Authorization"] = `Bearer ${token}`;

  const config = {
    method,
    headers,
  };
  if (body) config.body = JSON.stringify(body);

  const response = await fetch(`${API_BASE}${endpoint}`, config);
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || "API request failed");
  return data;
};

// ------------------------ AUTH SECTION COMPONENT ------------------------
const AuthSection = ({ onLogin, onRegister, loading, error, lang }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");

  const translations = {
    ar: {
      login: "تسجيل الدخول",
      register: "إنشاء حساب",
      email: "البريد الإلكتروني",
      password: "كلمة المرور",
      fullName: "الاسم الكامل",
      switchToRegister: "ليس لديك حساب؟ سجل الآن",
      switchToLogin: "لديك حساب؟ سجل دخول",
    },
    en: {
      login: "Login",
      register: "Register",
      email: "Email",
      password: "Password",
      fullName: "Full Name",
      switchToRegister: "No account? Register",
      switchToLogin: "Have an account? Login",
    },
  };
  const t = translations[lang];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isLogin) onLogin(email, password);
    else onRegister(fullName, email, password);
  };

  return (
    <div style={authStyles.container}>
      <div style={authStyles.card}>
        <h2>{isLogin ? t.login : t.register}</h2>
        {error && <div style={authStyles.error}>{error}</div>}
        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder={t.email}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={authStyles.input}
            required
          />
          <input
            type="password"
            placeholder={t.password}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={authStyles.input}
            required
          />
          {!isLogin && (
            <input
              type="text"
              placeholder={t.fullName}
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              style={authStyles.input}
              required
            />
          )}
          <button type="submit" disabled={loading} style={authStyles.button}>
            {loading ? <FaSpinner className="spin" /> : (isLogin ? t.login : t.register)}
          </button>
        </form>
        <p style={authStyles.switch} onClick={() => setIsLogin(!isLogin)}>
          {isLogin ? t.switchToRegister : t.switchToLogin}
        </p>
      </div>
    </div>
  );
};

// ------------------------ MODAL COMPONENT ------------------------
const Modal = ({ children, onClose, title }) => (
  <div style={modalStyles.overlay} onClick={onClose}>
    <div style={modalStyles.modal} onClick={(e) => e.stopPropagation()}>
      <h3>{title}</h3>
      {children}
      <button onClick={onClose} style={modalStyles.close}>
        ×
      </button>
    </div>
  </div>
);

// ------------------------ MAIN COMPONENT ------------------------
const SmartDashboard = () => {
  // ==================== LANGUAGE ====================
  const [lang, setLang] = useState("ar");

  // ==================== AUTH STATE ====================
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState("");
  const [token, setToken] = useState(localStorage.getItem("token") || null);
  const [user, setUser] = useState(null);

  // ==================== DASHBOARD DATA STATE ====================
  const [subscription, setSubscription] = useState(null);
  const [projects, setProjects] = useState([]);
  const [payments, setPayments] = useState({ history: [], currentStatus: "paid", lastPayment: null, nextPayment: null });
  const [notifications, setNotifications] = useState([]);
  const [activePackages, setActivePackages] = useState([]);
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const [showContactModal, setShowContactModal] = useState(false);
  const [showAddProjectModal, setShowAddProjectModal] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const [contactForm, setContactForm] = useState({ fullName: "", email: "", phone: "", subject: "", message: "" });
  const [newProjectName, setNewProjectName] = useState("");
  const [newProjectDesc, setNewProjectDesc] = useState("");
  const [loading, setLoading] = useState(false);
  const [paymentProcessing, setPaymentProcessing] = useState(false);
  const [upgradingPlan, setUpgradingPlan] = useState(false);
  const [autoCheckEnabled, setAutoCheckEnabled] = useState(true);
  const [lastChecked, setLastChecked] = useState(new Date());

  // ==================== TRANSLATIONS (abbreviated but complete) ====================
  const translations = {
    sidebar: {
      ar: { logo: "SmartPanel", menuDashboard: "لوحة التحكم", menuSubscription: "الاشتراك", menuPayments: "المدفوعات", menuNotifications: "الإشعارات", menuPortfolio: "الأعمال", autoCheckLabel: "تحديث تلقائي", lastCheck: "آخر تحديث" },
      en: { logo: "SmartPanel", menuDashboard: "Dashboard", menuSubscription: "Subscription", menuPayments: "Payments", menuNotifications: "Notifications", menuPortfolio: "Portfolio", autoCheckLabel: "Auto Check", lastCheck: "Last check" },
    },
    navbar: {
      ar: { welcome: "مرحباً بعودتك، {name}! 👋", subText: "لوحة تحكم ذكية مع مراقبة تلقائية للحالة" },
      en: { welcome: "Welcome Back, {name}! 👋", subText: "Smart dashboard with automatic status monitoring" },
    },
    cards: {
      ar: { subscription: "حالة الاشتراك", projects: "نظرة عامة على المشاريع", paymentHealth: "صحة الدفع", inProgress: "قيد التنفيذ", pending: "قيد المراجعة", completed: "مكتمل", projectNeedsAttention: "مشروع(مشاريع) تحتاج اهتمام", lastPayment: "آخر دفعة", nextPayment: "الدفعة القادمة", renews: "التجديد", daysLeft: "أيام متبقية" },
      en: { subscription: "Subscription Status", projects: "Projects Overview", paymentHealth: "Payment Health", inProgress: "In Progress", pending: "Pending", completed: "Completed", projectNeedsAttention: "project(s) need attention", lastPayment: "Last Payment", nextPayment: "Next Payment", renews: "Renews", daysLeft: "days left" },
    },
    projectTable: {
      ar: { title: "جميع المشاريع", checkStatus: "تحديث الحالة", projectName: "اسم المشروع", status: "الحالة", progress: "التقدم", dueDate: "تاريخ الاستحقاق", lastUpdate: "آخر تحديث", actions: "إجراءات", view: "عرض", overdue: "متأخر", addProject: "إضافة مشروع", edit: "تعديل", delete: "حذف" },
      en: { title: "All Projects Status", checkStatus: "Check Status", projectName: "Project Name", status: "Status", progress: "Progress", dueDate: "Due Date", lastUpdate: "Last Update", actions: "Actions", view: "View", overdue: "Overdue", addProject: "Add Project", edit: "Edit", delete: "Delete" },
    },
    paymentTable: {
      ar: { title: "سجل المدفوعات والفواتير", refresh: "تحديث", invoice: "رقم الفاتورة", date: "التاريخ", amount: "المبلغ", method: "طريقة الدفع", status: "الحالة", action: "إجراء", download: "تحميل", retry: "إعادة المحاولة", processing: "قيد المعالجة", paid: "مدفوع", pendingReview: "قيد المراجعة", failed: "فشل" },
      en: { title: "Payment History & Invoices", refresh: "Refresh", invoice: "Invoice #", date: "Date", amount: "Amount", method: "Method", status: "Status", action: "Action", download: "PDF", retry: "Retry", processing: "Processing", paid: "Paid", pendingReview: "Pending Review", failed: "Failed" },
    },
    buttons: {
      ar: { payNow: "ادفع الآن", upgradePlan: "ترقية الباقة", viewAllInvoices: "عرض جميع الفواتير", markAllRead: "تحديد الكل كمقروء", contactSupport: "اتصل بالدعم", send: "إرسال", cancelSubscription: "إلغاء الاشتراك", add: "إضافة", update: "تحديث" },
      en: { payNow: "Pay Now", upgradePlan: "Upgrade Plan", viewAllInvoices: "View All Invoices", markAllRead: "Mark all as read", contactSupport: "Contact Support", send: "Send", cancelSubscription: "Cancel Subscription", add: "Add", update: "Update" },
    },
    contactModal: {
      ar: { title: "تواصل مع الدعم", fullName: "الاسم الكامل", email: "البريد الإلكتروني", phone: "الهاتف", subject: "الموضوع", message: "الرسالة", sendSuccess: "تم إرسال رسالتك بنجاح" },
      en: { title: "Contact Support", fullName: "Full Name", email: "Email", phone: "Phone", subject: "Subject", message: "Message", sendSuccess: "Your message has been sent successfully" },
    },
    upgradeModal: {
      ar: { title: "اختر باقة جديدة", price: "السعر", maxProjects: "الحد الأقصى للمشاريع", subscribe: "اشترك" },
      en: { title: "Choose a new package", price: "Price", maxProjects: "Max Projects", subscribe: "Subscribe" },
    },
    statusMessages: {
      ar: { paymentProcessing: "🔄 جاري معالجة الدفع...", paymentSuccess: "✓ تمت معالجة الدفع بنجاح!", subscriptionCancelled: "✓ تم إلغاء الاشتراك", projectAdded: "✓ تم إضافة المشروع", projectUpdated: "✓ تم تحديث المشروع", projectDeleted: "✓ تم حذف المشروع", subscriptionExpiring: (days) => `⚠️ اشتراكك ينتهي بعد ${days} أيام!`, subscriptionExpired: "❌ انتهى اشتراكك!", projectOverdue: (name, days) => `مشروع "${name}" متأخر ${days} يومًا!` },
      en: { paymentProcessing: "🔄 Processing payment...", paymentSuccess: "✓ Payment processed successfully!", subscriptionCancelled: "✓ Subscription cancelled", projectAdded: "✓ Project added", projectUpdated: "✓ Project updated", projectDeleted: "✓ Project deleted", subscriptionExpiring: (days) => `⚠️ Your subscription expires in ${days} days!`, subscriptionExpired: "❌ Your subscription has expired!", projectOverdue: (name, days) => `Project "${name}" is ${days} day(s) overdue!` },
    },
    notifications: {
      ar: { title: "إشعارات وتنبيهات ذكية", noNotifications: "لا توجد إشعارات جديدة" },
      en: { title: "Smart Notifications & Alerts", noNotifications: "No new notifications" },
    },
  };

  // ==================== AUTH FUNCTIONS ====================
  const handleLogin = async (email, password) => {
    setAuthLoading(true);
    setAuthError("");
    try {
      const data = await apiRequest("/auth/Login", "POST", { email, password });
      if (data.token) {
        localStorage.setItem("token", data.token);
        setToken(data.token);
        setIsAuthenticated(true);
        setUser(data.user || { fullName: email.split("@")[0] });
        await loadDashboardData(data.token);
      } else throw new Error("No token received");
    } catch (err) {
      setAuthError(err.message);
    } finally {
      setAuthLoading(false);
    }
  };

  const handleRegister = async (fullName, email, password) => {
    setAuthLoading(true);
    setAuthError("");
    try {
      await apiRequest("/auth/register", "POST", { fullName, email, password });
      await handleLogin(email, password);
    } catch (err) {
      setAuthError(err.message);
    } finally {
      setAuthLoading(false);
    }
  };

  const loadDashboardData = async (authToken) => {
    setLoading(true);
    try {
      const subData = await apiRequest("/Subscriptions/GetById/1", "GET", null, authToken);
      setSubscription(subData);
      const projectsData = await apiRequest("/Projects/my", "GET", null, authToken);
      setProjects(projectsData);
      const paymentsData = await apiRequest("/Payments/my", "GET", null, authToken);
      setPayments(paymentsData);
      const packagesData = await apiRequest("/Packages/active", "GET", null, authToken);
      setActivePackages(packagesData);
      generateNotifications(subData, projectsData, paymentsData);
    } catch (err) {
      console.error("Failed to load dashboard data", err);
      addNotification("system", err.message, "high");
    } finally {
      setLoading(false);
      setLastChecked(new Date());
    }
  };

  const generateNotifications = (sub, projs, pays) => {
    const newNotifs = [];
    if (sub && sub.daysRemaining <= 7 && sub.daysRemaining > 0)
      newNotifs.push({ id: Date.now(), type: "subscription", message: translations.statusMessages[lang].subscriptionExpiring(sub.daysRemaining), time: new Date().toISOString(), read: false, priority: "high" });
    if (sub && sub.daysRemaining <= 0)
      newNotifs.push({ id: Date.now() + 1, type: "subscription", message: translations.statusMessages[lang].subscriptionExpired, time: new Date().toISOString(), read: false, priority: "critical" });
    projs.forEach((p) => {
      if (p.status !== "Completed" && new Date(p.dueDate) < new Date())
        newNotifs.push({ id: Date.now() + p.id, type: "project", message: translations.statusMessages[lang].projectOverdue(p.name, 1), time: new Date().toISOString(), read: false, priority: "critical" });
    });
    setNotifications((prev) => [...newNotifs, ...prev]);
  };

  const addNotification = (type, message, priority) => {
    setNotifications((prev) => [{ id: Date.now(), type, message, time: new Date().toISOString(), read: false, priority }, ...prev]);
  };

  // ==================== API INTEGRATION HANDLERS ====================
  const handlePayMonthly = async () => {
    setPaymentProcessing(true);
    addNotification("payment", translations.statusMessages[lang].paymentProcessing, "medium");
    try {
      await apiRequest("/Subscriptions/1/pay-monthly", "POST", { paymentMethod: "Visa", transactionReference: `TRX-${Date.now()}`, notes: "Monthly subscription payment" }, token);
      addNotification("payment", translations.statusMessages[lang].paymentSuccess, "low");
      await loadDashboardData(token);
    } catch (err) {
      addNotification("payment", err.message, "critical");
    } finally {
      setPaymentProcessing(false);
    }
  };

  const handleUpgradePlan = async (packageId) => {
    setUpgradingPlan(true);
    try {
      await apiRequest("/Subscriptions/subscribe", "POST", { packageId }, token);
      addNotification("subscription", "✨ Plan upgraded successfully!", "low");
      setShowUpgradeModal(false);
      await loadDashboardData(token);
    } catch (err) {
      addNotification("subscription", err.message, "critical");
    } finally {
      setUpgradingPlan(false);
    }
  };

  const handleCancelSubscription = async () => {
    if (window.confirm(lang === "ar" ? "هل أنت متأكد من إلغاء الاشتراك؟" : "Are you sure you want to cancel your subscription?")) {
      try {
        await apiRequest("/Subscriptions/cancel/1", "POST", null, token);
        addNotification("subscription", translations.statusMessages[lang].subscriptionCancelled, "low");
        await loadDashboardData(token);
      } catch (err) {
        addNotification("subscription", err.message, "critical");
      }
    }
  };

  const handleAddProject = async () => {
    if (!newProjectName.trim()) return;
    try {
      await apiRequest("/Projects/Create", "POST", { name: newProjectName, description: newProjectDesc }, token);
      addNotification("project", translations.statusMessages[lang].projectAdded, "low");
      setShowAddProjectModal(false);
      setNewProjectName("");
      setNewProjectDesc("");
      await loadDashboardData(token);
    } catch (err) {
      addNotification("project", err.message, "critical");
    }
  };

  const handleUpdateProject = async () => {
    if (!editingProject) return;
    try {
      await apiRequest(`/Projects/Update/${editingProject.id}`, "PUT", { name: editingProject.name, description: editingProject.description, status: editingProject.status }, token);
      addNotification("project", translations.statusMessages[lang].projectUpdated, "low");
      setEditingProject(null);
      await loadDashboardData(token);
    } catch (err) {
      addNotification("project", err.message, "critical");
    }
  };

  const handleDeleteProject = async (projectId) => {
    if (window.confirm(lang === "ar" ? "حذف المشروع؟" : "Delete project?")) {
      try {
        await apiRequest(`/Projects/Delete/${projectId}`, "DELETE", null, token);
        addNotification("project", translations.statusMessages[lang].projectDeleted, "low");
        await loadDashboardData(token);
      } catch (err) {
        addNotification("project", err.message, "critical");
      }
    }
  };

  const handleContactSend = async () => {
    try {
      await apiRequest("/Contact/send", "POST", contactForm, token);
      addNotification("system", translations.contactModal[lang].sendSuccess, "low");
      setShowContactModal(false);
      setContactForm({ fullName: "", email: "", phone: "", subject: "", message: "" });
    } catch (err) {
      addNotification("system", err.message, "critical");
    }
  };

  const handleRefreshPaymentHistory = async () => {
    await loadDashboardData(token);
  };

  const runAllChecks = async () => {
    await loadDashboardData(token);
  };

  // Auto-check every 30 seconds
  useEffect(() => {
    if (autoCheckEnabled && token) {
      const interval = setInterval(runAllChecks, 30000);
      return () => clearInterval(interval);
    }
  }, [autoCheckEnabled, token]);

  // Initial load if token exists
  useEffect(() => {
    if (token) {
      setIsAuthenticated(true);
      loadDashboardData(token);
    }
  }, [token]);

  // ==================== HELPER FUNCTIONS ====================
  const getProjectStatusInfo = (status) => {
    const labels = {
      ar: {
        InProgress: { label: "قيد التنفيذ", color: "#0E74AB", icon: <FaSpinner />, bg: "#E3F2FD" },
        PendingReview: { label: "قيد المراجعة", color: "#FF9800", icon: <MdPendingActions />, bg: "#FFF3E0" },
        Completed: { label: "مكتمل", color: "#4CAF50", icon: <FaRegCheckCircle />, bg: "#E8F5E9" },
      },
      en: {
        InProgress: { label: "In Progress", color: "#0E74AB", icon: <FaSpinner />, bg: "#E3F2FD" },
        PendingReview: { label: "Pending Review", color: "#FF9800", icon: <MdPendingActions />, bg: "#FFF3E0" },
        Completed: { label: "Completed", color: "#4CAF50", icon: <FaRegCheckCircle />, bg: "#E8F5E9" },
      },
    };
    return labels[lang][status] || { label: status, color: "#9E9E9E", icon: <FaClock />, bg: "#F5F5F5" };
  };

  const formatDate = (dateStr) => (dateStr ? new Date(dateStr).toLocaleDateString(lang === "ar" ? "ar-EG" : "en-US") : "");
  const formatTimeAgo = (dateStr) => {
    if (!dateStr) return "";
    const date = new Date(dateStr);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    if (diffMins < 1) return lang === "ar" ? "الآن" : "Just now";
    if (diffMins < 60) return lang === "ar" ? `منذ ${diffMins} دقيقة` : `${diffMins} minutes ago`;
    const diffHours = Math.floor(diffMins / 60);
    if (diffHours < 24) return lang === "ar" ? `منذ ${diffHours} ساعة` : `${diffHours} hours ago`;
    const diffDays = Math.floor(diffHours / 24);
    if (diffDays < 7) return lang === "ar" ? `منذ ${diffDays} يوم` : `${diffDays} days ago`;
    return formatDate(dateStr);
  };

  const unreadCount = notifications.filter((n) => !n.read).length;
  const projectsNeedingAttention = projects.filter((p) => p.status !== "Completed" && new Date(p.dueDate) < new Date()).length;

  // ==================== RENDER AUTH OR DASHBOARD ====================
  if (!isAuthenticated) {
    return (
      <AuthSection
        onLogin={handleLogin}
        onRegister={handleRegister}
        loading={authLoading}
        error={authError}
        lang={lang}
      />
    );
  }

  // ==================== DASHBOARD RENDER ====================
  return (
    <div className="dashboard-container" style={styles.container} dir={lang === "ar" ? "rtl" : "ltr"}>
      {/* Language Switcher */}
      <button
        onClick={() => setLang(lang === "ar" ? "en" : "ar")}
        style={{
          position: "fixed",
          top: 65,
          right: 50,
          zIndex: 1000,
          background: "#0E74AB",
          color: "white",
          border: "none",
          borderRadius: 40,
          padding: "8px 16px",
          fontWeight: "bold",
          cursor: "pointer",
        }}
      >
        {lang === "ar" ? "English" : "العربية"}
      </button>

      {/* Sidebar */}
      <aside style={styles.sidebar}>
        <div style={styles.logoContainer}>
          <FaShieldAlt size={28} />
          <h2 style={styles.logo}>{translations.sidebar[lang].logo}</h2>
        </div>
        <ul style={styles.menu}>
          <li style={styles.menuItemActive}>
            <FaChartLine /> {translations.sidebar[lang].menuDashboard}
          </li>
          <li style={styles.menuItem}>
            <FaCreditCard /> {translations.sidebar[lang].menuSubscription}
          </li>
          <li style={styles.menuItem}>
            <FaWallet /> {translations.sidebar[lang].menuPayments}
          </li>
          <li style={styles.menuItem}>
            <FaBell /> {translations.sidebar[lang].menuNotifications}
            {unreadCount > 0 && <span style={styles.badge}>{unreadCount}</span>}
          </li>
          <li style={styles.menuItem}>
            <FaTasks /> {translations.sidebar[lang].menuPortfolio}
          </li>
        </ul>
        <div style={styles.autoCheckContainer}>
          <div>
            <FaSyncAlt /> <span>{translations.sidebar[lang].autoCheckLabel}</span>
          </div>
          <label style={styles.switch}>
            <input type="checkbox" checked={autoCheckEnabled} onChange={() => setAutoCheckEnabled(!autoCheckEnabled)} />
            <span className="slider"></span>
          </label>
        </div>
        <div style={styles.lastChecked}>
          <FaClock /> {translations.sidebar[lang].lastCheck}: {formatTimeAgo(lastChecked)}
        </div>
      </aside>

      {/* Main Content */}
      <main style={styles.main}>
        <div style={styles.navbar}>
          <div>
            <h3>{translations.navbar[lang].welcome.replace("{name}", user?.fullName || "")}</h3>
            <p>{translations.navbar[lang].subText}</p>
          </div>
          <div style={styles.navActions}>
            <button style={styles.iconBtn} onClick={runAllChecks} disabled={loading}>
              <FaSyncAlt className={loading ? "spin" : ""} />
            </button>
            <button style={styles.iconBtn} onClick={() => setShowContactModal(true)}>
              <FaEnvelope />
            </button>
            <div style={styles.avatar}>{user?.fullName?.charAt(0) || "A"}</div>
          </div>
        </div>

        {/* Summary Cards */}
        <div style={styles.cards}>
          <div style={{ ...styles.card, background: "linear-gradient(135deg, #0E74AB 0%, #0A5A85 100%)" }}>
            <div style={styles.cardHeader}>
              <FaCreditCard size={28} />
              <h4>{translations.cards[lang].subscription}</h4>
            </div>
            {subscription ? (
              <div>
                <p style={styles.planName}>{subscription.plan || subscription.name}</p>
                <div style={styles.statusIndicator}>
                  <div style={{ ...styles.statusDot, background: subscription.isActive ? "#4CAF50" : "#F44336" }} />
                  <span>{subscription.isActive ? "Active" : "Expired"}</span>
                </div>
                <p>💰 {subscription.price}</p>
                <p>⏰ {subscription.daysRemaining} {translations.cards[lang].daysLeft}</p>
                <button onClick={handleCancelSubscription} style={styles.cancelBtn}>
                  {translations.buttons[lang].cancelSubscription}
                </button>
              </div>
            ) : (
              <p>No active subscription</p>
            )}
          </div>

          <div style={{ ...styles.card, background: "linear-gradient(135deg, #4A90E2 0%, #357ABD 100%)" }}>
            <div style={styles.cardHeader}>
              <FaTasks size={28} />
              <h4>{translations.cards[lang].projects}</h4>
            </div>
            <div style={styles.projectStats}>
              <div>
                <span style={styles.statNumber}>{projects.filter((p) => p.status === "InProgress").length}</span>
                <span>{translations.cards[lang].inProgress}</span>
              </div>
              <div>
                <span style={styles.statNumber}>{projects.filter((p) => p.status === "PendingReview").length}</span>
                <span>{translations.cards[lang].pending}</span>
              </div>
              <div>
                <span style={styles.statNumber}>{projects.filter((p) => p.status === "Completed").length}</span>
                <span>{translations.cards[lang].completed}</span>
              </div>
            </div>
            {projectsNeedingAttention > 0 && (
              <div style={styles.attentionAlert}>
                <FaExclamationTriangle />
                <span>
                  {projectsNeedingAttention} {translations.cards[lang].projectNeedsAttention}
                </span>
              </div>
            )}
            <button onClick={() => setShowAddProjectModal(true)} style={styles.textBtn}>
              <FaPlus /> {translations.projectTable[lang].addProject}
            </button>
          </div>

          <div style={{ ...styles.card, background: "linear-gradient(135deg, #2ECC71 0%, #27AE60 100%)" }}>
            <div style={styles.cardHeader}>
              <FaWallet size={28} />
              <h4>{translations.cards[lang].paymentHealth}</h4>
            </div>
            <div style={styles.paymentMeta}>
              <div>
                <p>{translations.cards[lang].lastPayment}</p>
                <p>{payments.lastPayment?.amount || "-"}</p>
                <p>{formatDate(payments.lastPayment?.date)}</p>
              </div>
              <div>
                <p>{translations.cards[lang].nextPayment}</p>
                <p>{payments.nextPayment?.amount || "-"}</p>
                <p>{formatDate(payments.nextPayment?.date)}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Projects Table */}
        <div style={styles.tableContainer}>
          <div style={styles.sectionHeader}>
            <h4>
              <FaTasks /> {translations.projectTable[lang].title}
            </h4>
            <button style={styles.textBtn} onClick={() => loadDashboardData(token)}>
              <MdRefresh /> {translations.projectTable[lang].checkStatus}
            </button>
          </div>
          <div className="table-responsive">
            <table style={styles.table}>
              <thead>
                <tr>
                  <th>{translations.projectTable[lang].projectName}</th>
                  <th>{translations.projectTable[lang].status}</th>
                  <th>{translations.projectTable[lang].progress}</th>
                  <th>{translations.projectTable[lang].dueDate}</th>
                  <th>{translations.projectTable[lang].lastUpdate}</th>
                  <th>{translations.projectTable[lang].actions}</th>
                </tr>
              </thead>
              <tbody>
                {projects.map((p) => {
                  const status = getProjectStatusInfo(p.status);
                  return (
                    <tr key={p.id}>
                      <td>{p.name}</td>
                      <td>
                        <span style={{ ...styles.statusBadgeSmall, background: status.bg, color: status.color }}>
                          {status.icon} {status.label}
                        </span>
                      </td>
                      <td>
                        <div style={styles.smallProgress}>
                          <div style={{ ...styles.smallProgressBar, width: `${p.progress || 0}%`, background: status.color }} />
                          <span>{p.progress || 0}%</span>
                        </div>
                      </td>
                      <td>{formatDate(p.dueDate)}</td>
                      <td>{formatTimeAgo(p.lastUpdate)}</td>
                      <td>
                        <button style={styles.actionBtnSmall} onClick={() => setEditingProject(p)}>
                          <FaEdit /> {translations.projectTable[lang].edit}
                        </button>
                        <button style={{ ...styles.actionBtnSmall, background: "#F44336", marginLeft: 8 }} onClick={() => handleDeleteProject(p.id)}>
                          <FaTrash /> {translations.projectTable[lang].delete}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Payment History */}
        <div style={styles.tableContainer}>
          <div style={styles.sectionHeader}>
            <h4>
              <FaFileInvoice /> {translations.paymentTable[lang].title}
            </h4>
            <button style={styles.textBtn} onClick={handleRefreshPaymentHistory}>
              <MdRefresh /> {translations.paymentTable[lang].refresh}
            </button>
          </div>
          <div className="table-responsive">
            <table style={styles.table}>
              <thead>
                <tr>
                  <th>{translations.paymentTable[lang].invoice}</th>
                  <th>{translations.paymentTable[lang].date}</th>
                  <th>{translations.paymentTable[lang].amount}</th>
                  <th>{translations.paymentTable[lang].method}</th>
                  <th>{translations.paymentTable[lang].status}</th>
                  <th>{translations.paymentTable[lang].action}</th>
                </tr>
              </thead>
              <tbody>
                {payments.history?.map((pay) => (
                  <tr key={pay.id}>
                    <td>{pay.invoice}</td>
                    <td>{formatDate(pay.date)}</td>
                    <td>{pay.amount}</td>
                    <td>{pay.method}</td>
                    <td>{pay.status}</td>
                    <td>
                      {pay.status === "paid" ? (
                        <button style={styles.downloadBtn} onClick={() => alert("Download PDF")}>
                          <FaDownload /> {translations.paymentTable[lang].download}
                        </button>
                      ) : pay.status === "failed" ? (
                        <button style={styles.retryBtn} onClick={handlePayMonthly}>
                          <MdRefresh /> {translations.paymentTable[lang].retry}
                        </button>
                      ) : (
                        <span>{translations.paymentTable[lang].processing}</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Action Buttons */}
        <div style={styles.actions}>
          <button style={styles.primaryBtn} onClick={handlePayMonthly} disabled={paymentProcessing}>
            {paymentProcessing ? <FaSpinner className="spin" /> : <MdPayment />}
            {paymentProcessing ? "Processing..." : translations.buttons[lang].payNow}
          </button>
          <button style={styles.secondaryBtn} onClick={() => setShowUpgradeModal(true)}>
            <FaCrown /> {translations.buttons[lang].upgradePlan}
          </button>
          <button style={styles.outlineBtn} onClick={() => setShowContactModal(true)}>
            <FaEnvelope /> {translations.buttons[lang].contactSupport}
          </button>
        </div>

        {/* Notifications */}
        <div style={styles.notifications}>
          <div style={styles.sectionHeader}>
            <h4>
              <FaBell /> {translations.notifications[lang].title}
            </h4>
            <button style={styles.textBtn} onClick={() => setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))}>
              {translations.buttons[lang].markAllRead}
            </button>
          </div>
          <div style={styles.notificationsList}>
            {notifications.length === 0 ? (
              <div style={styles.emptyNotifications}>
                <FaBell size={40} style={{ opacity: 0.3 }} />
                <p>{translations.notifications[lang].noNotifications}</p>
              </div>
            ) : (
              notifications.map((n) => (
                <div
                  key={n.id}
                  style={{
                    ...styles.notificationItem,
                    opacity: n.read ? 0.7 : 1,
                    borderLeft: `4px solid ${n.priority === "critical" ? "#F44336" : n.priority === "high" ? "#FF9800" : "#0E74AB"}`,
                  }}
                  onClick={() => setNotifications((prev) => prev.map((not) => (not.id === n.id ? { ...not, read: true } : not)))}
                >
                  <div style={styles.notifIcon}>{n.type === "project" ? <FaTasks /> : n.type === "payment" ? <MdPayment /> : <FaBell />}</div>
                  <div style={styles.notifContent}>
                    <p>{n.message}</p>
                    <span>{formatTimeAgo(n.time)}</span>
                  </div>
                  {!n.read && <div style={styles.unreadDot} />}
                </div>
              ))
            )}
          </div>
        </div>
      </main>

      {/* Modals */}
      {showUpgradeModal && (
        <Modal onClose={() => setShowUpgradeModal(false)} title={translations.upgradeModal[lang].title}>
          {activePackages.map((pkg) => (
            <div key={pkg.id} style={{ marginBottom: 16, borderBottom: "1px solid #eee", paddingBottom: 12 }}>
              <h4>{pkg.name}</h4>
              <p>
                {translations.upgradeModal[lang].price}: {pkg.price}
              </p>
              <p>
                {translations.upgradeModal[lang].maxProjects}: {pkg.maxProjects}
              </p>
              <button onClick={() => handleUpgradePlan(pkg.id)} disabled={upgradingPlan} style={styles.primaryBtn}>
                {upgradingPlan ? <FaSpinner className="spin" /> : translations.upgradeModal[lang].subscribe}
              </button>
            </div>
          ))}
        </Modal>
      )}

      {showContactModal && (
        <Modal onClose={() => setShowContactModal(false)} title={translations.contactModal[lang].title}>
          <input
            type="text"
            placeholder={translations.contactModal[lang].fullName}
            value={contactForm.fullName}
            onChange={(e) => setContactForm({ ...contactForm, fullName: e.target.value })}
            style={modalStyles.input}
          />
          <input
            type="email"
            placeholder={translations.contactModal[lang].email}
            value={contactForm.email}
            onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
            style={modalStyles.input}
          />
          <input
            type="tel"
            placeholder={translations.contactModal[lang].phone}
            value={contactForm.phone}
            onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
            style={modalStyles.input}
          />
          <input
            type="text"
            placeholder={translations.contactModal[lang].subject}
            value={contactForm.subject}
            onChange={(e) => setContactForm({ ...contactForm, subject: e.target.value })}
            style={modalStyles.input}
          />
          <textarea
            placeholder={translations.contactModal[lang].message}
            value={contactForm.message}
            onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
            style={modalStyles.textarea}
          />
          <button onClick={handleContactSend} style={styles.primaryBtn}>
            {translations.buttons[lang].send}
          </button>
        </Modal>
      )}

      {showAddProjectModal && (
        <Modal onClose={() => setShowAddProjectModal(false)} title={translations.projectTable[lang].addProject}>
          <input
            type="text"
            placeholder="Project Name"
            value={newProjectName}
            onChange={(e) => setNewProjectName(e.target.value)}
            style={modalStyles.input}
          />
          <textarea
            placeholder="Description"
            value={newProjectDesc}
            onChange={(e) => setNewProjectDesc(e.target.value)}
            style={modalStyles.textarea}
          />
          <button onClick={handleAddProject} style={styles.primaryBtn}>
            {translations.buttons[lang].add}
          </button>
        </Modal>
      )}

      {editingProject && (
        <Modal onClose={() => setEditingProject(null)} title={translations.projectTable[lang].edit}>
          <input
            type="text"
            value={editingProject.name}
            onChange={(e) => setEditingProject({ ...editingProject, name: e.target.value })}
            style={modalStyles.input}
          />
          <textarea
            value={editingProject.description}
            onChange={(e) => setEditingProject({ ...editingProject, description: e.target.value })}
            style={modalStyles.textarea}
          />
          <select
            value={editingProject.status}
            onChange={(e) => setEditingProject({ ...editingProject, status: e.target.value })}
            style={modalStyles.input}
          >
            <option value="InProgress">In Progress</option>
            <option value="PendingReview">Pending Review</option>
            <option value="Completed">Completed</option>
          </select>
          <button onClick={handleUpdateProject} style={styles.primaryBtn}>
            {translations.buttons[lang].update}
          </button>
        </Modal>
      )}

      <style
        dangerouslySetInnerHTML={{
          __html: `
            @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
            .spin { animation: spin 1s linear infinite; }
            button { cursor: pointer; transition: all 0.2s ease; }
            .slider { position: absolute; cursor: pointer; top: 0; left: 0; right: 0; bottom: 0; background-color: #ccc; border-radius: 24px; transition: .4s; }
            .slider:before { position: absolute; content: ""; height: 18px; width: 18px; left: 3px; bottom: 3px; background-color: white; border-radius: 50%; transition: .4s; }
            input:checked + .slider { background-color: #4CAF50; }
            input:checked + .slider:before { transform: translateX(20px); }
            input { width: 0; height: 0; visibility: hidden; position: absolute; }
            @media (max-width: 992px) {
              .dashboard-container { flex-direction: column; }
              .dashboard-sidebar { width: 100% !important; }
            }
            @media (max-width: 768px) {
              .table-responsive { overflow-x: auto; }
              .actions-container { flex-direction: column; }
            }
          `,
        }}
      />
    </div>
  );
};

// ==================== STYLES ====================
const styles = {
  container: { display: "flex", minHeight: "100vh", fontFamily: "'Inter', 'Segoe UI', sans-serif", background: "#F8FAFE" },
  sidebar: { width: 280, background: "linear-gradient(180deg, #0A2E4D 0%, #0E74AB 100%)", color: "#fff", padding: "30px 20px", position: "relative" },
  logoContainer: { display: "flex", alignItems: "center", gap: 10, marginBottom: 50 },
  logo: { fontSize: 24, fontWeight: "bold", margin: 0 },
  menu: { listStyle: "none", padding: 0, margin: "0 0 40px" },
  menuItem: { display: "flex", alignItems: "center", gap: 12, padding: "12px 16px", borderRadius: 12, marginBottom: 8, cursor: "pointer", color: "rgba(255,255,255,0.8)", position: "relative" },
  menuItemActive: { display: "flex", alignItems: "center", gap: 12, padding: "12px 16px", borderRadius: 12, marginBottom: 8, cursor: "pointer", background: "rgba(255,255,255,0.15)", color: "#fff", fontWeight: 600 },
  badge: { position: "absolute", right: 16, background: "#F44336", color: "#fff", borderRadius: 10, padding: "2px 8px", fontSize: 11, fontWeight: "bold" },
  autoCheckContainer: { marginTop: 20, padding: 16, background: "rgba(255,255,255,0.1)", borderRadius: 12, display: "flex", justifyContent: "space-between", alignItems: "center" },
  switch: { position: "relative", display: "inline-block", width: 44, height: 24 },
  lastChecked: { position: "absolute", bottom: 20, left: 20, right: 20, fontSize: 11, opacity: 0.7, display: "flex", alignItems: "center", gap: 6 },
  main: { flex: 1, padding: "30px 40px", overflowY: "auto" },
  navbar: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 30, flexWrap: "wrap" },
  navActions: { display: "flex", alignItems: "center", gap: 20 },
  iconBtn: { background: "transparent", border: "none", fontSize: 20, cursor: "pointer", color: "#5A6E7C", padding: 8, borderRadius: 8 },
  avatar: { width: 42, height: 42, borderRadius: "50%", background: "#0E74AB", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "bold", fontSize: 18 },
  cards: { display: "flex", gap: 25, flexWrap: "wrap", marginBottom: 30 },
  card: { borderRadius: 20, flex: 1, minWidth: 280, padding: 24, color: "#fff", boxShadow: "0 8px 20px rgba(0,0,0,0.08)" },
  cardHeader: { display: "flex", alignItems: "center", gap: 12, marginBottom: 20 },
  planName: { fontSize: 20, fontWeight: "bold", margin: "0 0 12px" },
  statusIndicator: { display: "flex", alignItems: "center", gap: 8, marginBottom: 16 },
  statusDot: { width: 10, height: 10, borderRadius: "50%" },
  cancelBtn: { background: "#F44336", border: "none", padding: "8px 16px", borderRadius: 8, color: "#fff", marginTop: 10, cursor: "pointer" },
  projectStats: { display: "flex", justifyContent: "space-between", textAlign: "center", marginBottom: 16 },
  statNumber: { display: "block", fontSize: 28, fontWeight: "bold", marginBottom: 4 },
  attentionAlert: { background: "rgba(255,255,255,0.2)", padding: 10, borderRadius: 8, display: "flex", alignItems: "center", gap: 8, fontSize: 12, marginBottom: 12 },
  textBtn: { background: "transparent", border: "none", color: "#fff", cursor: "pointer", display: "flex", alignItems: "center", gap: 6, fontSize: 13, padding: "8px 12px", borderRadius: 8 },
  paymentMeta: { display: "flex", gap: 24, marginTop: 8 },
  tableContainer: { background: "#fff", borderRadius: 20, padding: 24, marginBottom: 30, boxShadow: "0 4px 12px rgba(0,0,0,0.05)" },
  sectionHeader: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20, flexWrap: "wrap" },
  table: { width: "100%", borderCollapse: "collapse", fontSize: 14 },
  statusBadgeSmall: { display: "inline-flex", alignItems: "center", gap: 4, padding: "4px 10px", borderRadius: 20, fontSize: 12, fontWeight: 500 },
  smallProgress: { display: "flex", alignItems: "center", gap: 8 },
  smallProgressBar: { width: 60, height: 4, borderRadius: 2 },
  actionBtnSmall: { background: "#0E74AB", color: "#fff", border: "none", padding: "6px 12px", borderRadius: 6, cursor: "pointer", fontSize: 12, display: "inline-flex", alignItems: "center", gap: 4, marginRight: 8 },
  downloadBtn: { background: "#F0F2F5", border: "none", padding: "6px 12px", borderRadius: 8, cursor: "pointer", fontSize: 12, display: "inline-flex", alignItems: "center", gap: 4 },
  retryBtn: { background: "#FF9800", color: "#fff", border: "none", padding: "6px 12px", borderRadius: 8, cursor: "pointer", fontSize: 12, display: "inline-flex", alignItems: "center", gap: 4 },
  actions: { display: "flex", gap: 15, marginBottom: 30, flexWrap: "wrap" },
  primaryBtn: { background: "linear-gradient(135deg, #0E74AB 0%, #0A5A85 100%)", color: "#fff", border: "none", padding: "12px 28px", borderRadius: 12, cursor: "pointer", fontWeight: 600, display: "inline-flex", alignItems: "center", gap: 8, fontSize: 14 },
  secondaryBtn: { background: "#fff", color: "#0E74AB", border: "2px solid #0E74AB", padding: "12px 28px", borderRadius: 12, cursor: "pointer", fontWeight: 600, display: "inline-flex", alignItems: "center", gap: 8, fontSize: 14 },
  outlineBtn: { background: "#F8FAFE", color: "#2C3E50", border: "1px solid #E2E8F0", padding: "12px 28px", borderRadius: 12, cursor: "pointer", fontWeight: 500, display: "inline-flex", alignItems: "center", gap: 8, fontSize: 14 },
  notifications: { background: "#fff", borderRadius: 20, padding: 24, marginBottom: 30, boxShadow: "0 4px 12px rgba(0,0,0,0.05)" },
  notificationsList: { marginTop: 16, maxHeight: 400, overflowY: "auto" },
  notificationItem: { display: "flex", alignItems: "center", gap: 16, padding: 16, borderRadius: 16, marginBottom: 10, position: "relative", cursor: "pointer", background: "#fff", borderLeft: "4px solid #0E74AB" },
  notifIcon: { width: 40, height: 40, borderRadius: 12, background: "#F0F7FF", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 },
  notifContent: { flex: 1 },
  unreadDot: { width: 8, height: 8, borderRadius: "50%", background: "#0E74AB", position: "absolute", right: 20, top: 20 },
  emptyNotifications: { textAlign: "center", padding: 40, color: "#9E9E9E" },
};

const authStyles = {
  container: { display: "flex", justifyContent: "center", alignItems: "center", minHeight: "100vh", background: "#F0F2F5" },
  card: { background: "white", padding: 40, borderRadius: 20, width: 350, textAlign: "center", boxShadow: "0 10px 25px rgba(0,0,0,0.1)" },
  input: { width: "100%", padding: 12, margin: "10px 0", borderRadius: 8, border: "1px solid #ccc", fontSize: 14 },
  button: { background: "#0E74AB", color: "white", padding: 12, borderRadius: 8, width: "100%", border: "none", fontWeight: "bold", fontSize: 16, cursor: "pointer", marginTop: 10 },
  error: { color: "red", marginBottom: 10, fontSize: 14 },
  switch: { marginTop: 15, color: "#0E74AB", cursor: "pointer", fontSize: 14 },
};

const modalStyles = {
  overlay: { position: "fixed", top: 0, left: 0, right: 0, bottom: 0, background: "rgba(0,0,0,0.5)", display: "flex", justifyContent: "center", alignItems: "center", zIndex: 2000 },
  modal: { background: "white", padding: 30, borderRadius: 20, minWidth: 300, maxWidth: 500, width: "90%", position: "relative" },
  close: { position: "absolute", top: 10, right: 10, background: "none", border: "none", fontSize: 24, cursor: "pointer" },
  input: { width: "100%", padding: 12, margin: "10px 0", borderRadius: 8, border: "1px solid #ccc", fontSize: 14 },
  textarea: { width: "100%", padding: 12, margin: "10px 0", borderRadius: 8, border: "1px solid #ccc", fontSize: 14, minHeight: 80 },
};

export default SmartDashboard;