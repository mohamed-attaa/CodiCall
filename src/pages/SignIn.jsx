// SignIn.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api"; // تأكد إن ده المسار الصح

function SignIn() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // تغيير القيم (تم التعديل هنا 🔥)
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // تسجيل الدخول
  const handleSignIn = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await API.post("/auth/Login", formData);

      // تخزين التوكن
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("isLoggedIn", "true");

      // تحويل لصفحة الشروط
      navigate("/terms-consent");
    } catch (err) {
      console.log(err);

      // رسالة أدق حسب الرد من الباك
      setError(
        err.response?.data?.message ||
          "البريد الإلكتروني أو كلمة المرور غير صحيحة"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="signin-container">
      <h2>تسجيل الدخول</h2>

      <form onSubmit={handleSignIn}>
        <input
          type="email"
          name="email"
          placeholder="البريد الإلكتروني"
          required
          value={formData.email}
          onChange={handleChange}
        />

        <input
          type="password"
          name="password"
          placeholder="كلمة المرور"
          required
          value={formData.password}
          onChange={handleChange}
        />

        {error && <p className="error">{error}</p>}

        <button type="submit" disabled={loading}>
          {loading ? "جاري تسجيل الدخول..." : "تسجيل الدخول"}
        </button>
      </form>

      <style>{`
        .signin-container {
          min-height: 80vh;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          background: #dadee9;
          padding: 40px 20px;
        }

        .signin-container h2 {
          color: #0E74AB;
          margin-bottom: 30px;
          font-size: 28px;
          font-weight: bold;
        }

        .signin-container form {
          display: flex;
          flex-direction: column;
          gap: 20px;
          background: white;
          padding: 30px 40px;
          border-radius: 12px;
          box-shadow: 0 5px 20px rgba(0,0,0,0.1);
        }

        .signin-container input {
          padding: 12px 15px;
          border-radius: 8px;
          border: 1px solid #ccc;
          font-size: 16px;
          transition: all 0.3s ease;
        }

        .signin-container input:focus {
          outline: none;
          border-color: #0E74AB;
          box-shadow: 0 0 5px rgba(14, 116, 171, 0.5);
        }

        .signin-container button {
          padding: 12px 20px;
          background-color: #0E74AB;
          color: white;
          font-weight: 600;
          border: none;
          border-radius: 8px;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .signin-container button:hover {
          transform: translateY(-2px);
          box-shadow: 0 5px 15px rgba(14, 116, 171, 0.4);
        }

        .signin-container button:disabled {
          background: gray;
          cursor: not-allowed;
        }

        .error {
          color: red;
          font-size: 14px;
          text-align: center;
        }

        @media (max-width: 480px) {
          .signin-container form {
            width: 90%;
            padding: 20px;
          }
          .signin-container h2 {
            font-size: 24px;
          }
        }
      `}</style>
    </div>
  );
}

export default SignIn;