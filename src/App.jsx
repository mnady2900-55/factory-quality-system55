
import React, { useEffect, useState } from "react";
import { supabase } from "./supabase.js";

export default function App() {
  const [session, setSession] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [authMode, setAuthMode] = useState("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authMessage, setAuthMessage] = useState("");
  const [busy, setBusy] = useState(false);

  const [page, setPage] = useState("dashboard");

  const menu = [
    ["dashboard", "🏠", "لوحة التحكم"],
    ["inspections", "📋", "فحوصات الجودة"],
    ["charts", "📊", "الرسوم البيانية"],
    ["reports", "📑", "التقارير"],
    ["users", "👥", "إدارة المستخدمين"],
    ["settings", "⚙️", "الإعدادات"],
  ];

  const lines = [
    "الخط الأول",
    "الخط الثاني",
    "الخط الثالث",
    "الخط الرابع",
  ];

  const titles = {
    dashboard: "لوحة التحكم",
    inspections: "فحوصات الجودة",
    charts: "الرسوم البيانية",
    reports: "التقارير",
    users: "إدارة المستخدمين",
    settings: "الإعدادات",
  };

  const fixedColumns = [
    "وزن قبل التسوية",
    "الطول",
    "العرض",
    "السمك",
    "الوزن بعد التسوية",
  ];

  useEffect(() => {
    supabase.auth.getSession().then(({ data, error }) => {
      if (error) setAuthMessage(error.message);
      setSession(data?.session ?? null);
      setAuthLoading(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, currentSession) => {
      setSession(currentSession);
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleAuth = async (event) => {
    event.preventDefault();
    setBusy(true);
    setAuthMessage("");

    try {
      if (authMode === "login") {
        const { error } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });

        if (error) throw error;
      } else {
        const { data, error } = await supabase.auth.signUp({
          email: email.trim(),
          password,
        });

        if (error) throw error;

        if (!data.session) {
          setAuthMessage(
            "تم إنشاء الحساب. راجع بريدك الإلكتروني لتأكيد الحساب ثم سجّل الدخول."
          );
        } else {
          setAuthMessage("تم إنشاء الحساب بنجاح.");
        }
      }
    } catch (error) {
      setAuthMessage(error.message || "حدث خطأ أثناء تسجيل الدخول.");
    } finally {
      setBusy(false);
    }
  };

  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) setAuthMessage(error.message);
    else {
      setEmail("");
      setPassword("");
      setPage("dashboard");
    }
  };

  const [samples, setSamples] = useState([
    { id: 1, values: ["", "", "", "", ""] },
  ]);

  const [nextSampleId, setNextSampleId] = useState(2);

  const addSample = () => {
    setSamples((previous) => [
      ...previous,
      { id: nextSampleId, values: ["", "", "", "", ""] },
    ]);
    setNextSampleId((previous) => previous + 1);
  };

  const deleteSample = (id) => {
    setSamples((previous) =>
      previous.filter((sample) => sample.id !== id)
    );
  };

  const updateSample = (id, columnIndex, value) => {
    setSamples((previous) =>
      previous.map((sample) =>
        sample.id === id
          ? {
              ...sample,
              values: sample.values.map((item, index) =>
                index === columnIndex ? value : item
              ),
            }
          : sample
      )
    );
  };

  if (authLoading) {
    return (
      <div dir="rtl" style={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        background: "#f3f6fa",
        color: "#173b65",
        fontFamily: "Arial",
      }}>
        جارٍ التحقق من تسجيل الدخول...
      </div>
    );
  }

  if (!session) {
    return (
      <div dir="rtl" className="auth-page">
        <style>{`
          * { box-sizing: border-box; }
          body {
            margin: 0;
            font-family: Arial, sans-serif;
            background: #f3f6fa;
          }
          .auth-page {
            min-height: 100vh;
            display: flex;
            justify-content: center;
            align-items: center;
            padding: 20px;
          }
          .auth-card {
            width: 100%;
            max-width: 420px;
            background: white;
            border: 1px solid #e5eaf0;
            border-radius: 17px;
            padding: 28px;
            box-shadow: 0 8px 30px #142d4e12;
          }
          .auth-card h1 {
            color: #173b65;
            text-align: center;
            font-size: 23px;
            margin: 0 0 10px;
          }
          .auth-subtitle {
            color: #718096;
            text-align: center;
            font-size: 13px;
            margin-bottom: 28px;
          }
          .auth-field {
            display: flex;
            flex-direction: column;
            gap: 8px;
            margin-bottom: 17px;
          }
          .auth-field label {
            font-size: 13px;
            color: #52647a;
          }
          .auth-field input {
            padding: 13px;
            border: 1px solid #d9e1eb;
            border-radius: 8px;
            font-size: 14px;
            width: 100%;
            direction: ltr;
            text-align: left;
          }
          .auth-submit {
            width: 100%;
            padding: 14px;
            border: 0;
            border-radius: 8px;
            background: #1c4773;
            color: white;
            font-size: 15px;
            margin-top: 5px;
          }
          .auth-submit:disabled {
            opacity: .6;
            cursor: wait;
          }
          .auth-switch {
            width: 100%;
            border: 0;
            background: transparent;
            color: #1c4773;
            padding: 17px 5px 0;
            font-size: 13px;
          }
          .auth-message {
            background: #eef3f8;
            color: #28466b;
            padding: 12px;
            border-radius: 8px;
            font-size: 13px;
            line-height: 1.7;
            margin-top: 15px;
            overflow-wrap: anywhere;
          }
        `}</style>

        <form className="auth-card" onSubmit={handleAuth}>
          <h1>🏭 نظام إدارة جودة المصنع</h1>
          <div className="auth-subtitle">
            مصنع البسكويت - آيس كريم
          </div>

          <h2 style={{
            fontSize: 18,
            color: "#20334d",
            marginBottom: 20,
          }}>
            {authMode === "login" ? "تسجيل الدخول" : "إنشاء حساب جديد"}
          </h2>

          <div className="auth-field">
            <label>البريد الإلكتروني</label>
            <input
              type="email"
              required
              autoComplete="email"
              placeholder="example@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="auth-field">
            <label>كلمة المرور</label>
            <input
              type="password"
              required
              minLength={6}
              autoComplete={
                authMode === "login"
                  ? "current-password"
                  : "new-password"
              }
              placeholder="6 أحرف على الأقل"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button
            className="auth-submit"
            type="submit"
            disabled={busy}
          >
            {busy
              ? "جارٍ التنفيذ..."
              : authMode === "login"
                ? "دخول"
                : "إنشاء الحساب"}
          </button>

          <button
            className="auth-switch"
            type="button"
            onClick={() => {
              setAuthMode(
                authMode === "login" ? "signup" : "login"
              );
              setAuthMessage("");
            }}
          >
            {authMode === "login"
              ? "ليس لديك حساب؟ إنشاء حساب جديد"
              : "لديك حساب بالفعل؟ تسجيل الدخول"}
          </button>

          {authMessage && (
            <div className="auth-message">
              {authMessage}
            </div>
          )}
        </form>
      </div>
    );
  }

  return (
    <div dir="rtl" className="app">
      <style>{`
        * { box-sizing: border-box; }
        body {
          margin: 0;
          font-family: Arial, sans-serif;
          background: #f3f6fa;
        }
        button, input, select, textarea {
          font-family: inherit;
        }
        button { cursor: pointer; }
        .app { min-height: 100vh; color: #20334d; }
        .sidebar {
          position: fixed;
          right: 0;
          top: 0;
          bottom: 0;
          width: 245px;
          background: #142d4e;
          color: white;
          padding: 25px 16px;
          z-index: 5;
        }
        .brand {
          padding: 8px 10px 25px;
          border-bottom: 1px solid #ffffff25;
        }
        .brand h2 { font-size: 19px; margin: 0 0 9px; }
        .brand p { color: #b8c8dc; font-size: 12px; margin: 0; }
        .menu { margin-top: 25px; display: grid; gap: 9px; }
        .menu button {
          border: 0;
          border-radius: 9px;
          padding: 13px 12px;
          text-align: right;
          color: #dce6f2;
          background: transparent;
          font-size: 14px;
        }
        .menu button.active, .menu button:hover {
          background: #28466b;
          color: white;
        }
        .main { margin-right: 245px; padding: 28px; }
        .topbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
          margin-bottom: 28px;
        }
        .topbar h1 { font-size: 24px; margin: 0; }
        .topbar p {
          color: #718096;
          font-size: 13px;
          margin: 8px 0 0;
        }
        .user {
          background: white;
          border: 1px solid #e5eaf0;
          padding: 10px 15px;
          border-radius: 10px;
          font-size: 13px;
        }
        .logout {
          border: 0;
          background: #fff0f0;
          color: #b83232;
          padding: 9px 12px;
          border-radius: 8px;
          font-size: 12px;
        }
        .welcome {
          background: linear-gradient(110deg,#173b65,#285b87);
          color: white;
          padding: 25px;
          border-radius: 15px;
          margin-bottom: 23px;
        }
        .welcome h2 { margin: 0 0 10px; font-size: 21px; }
        .welcome p {
          margin: 0;
          color: #d5e3f1;
          font-size: 14px;
          line-height: 1.8;
        }
        .section-title { font-size: 17px; margin: 26px 0 15px; }
        .stats,.lines {
          display: grid;
          grid-template-columns: repeat(4,minmax(0,1fr));
          gap: 14px;
        }
        .card,.line-card,.form-card {
          background: white;
          border: 1px solid #e7ecf2;
          border-radius: 13px;
          padding: 19px;
        }
        .stat-label { color: #718096; font-size: 13px; }
        .stat-value {
          font-size: 27px;
          font-weight: bold;
          margin: 14px 0 7px;
          color: #173b65;
        }
        .muted { color: #8794a5; font-size: 11px; }
        .line-card h3 { font-size: 15px; margin: 0 0 15px; }
        .status {
          display: inline-block;
          background: #eef2f7;
          color: #65758a;
          border-radius: 20px;
          padding: 6px 10px;
          font-size: 11px;
        }
        .actions { display: flex; flex-wrap: wrap; gap: 12px; }
        .action {
          background: #1c4773;
          color: white;
          border: 0;
          border-radius: 9px;
          padding: 13px 18px;
          font-size: 13px;
        }
        .action.secondary {
          background: white;
          color: #1c4773;
          border: 1px solid #cbd7e5;
        }
        .empty {
          text-align: center;
          padding: 55px 20px;
          color: #718096;
        }
        .empty strong {
          display: block;
          color: #20334d;
          font-size: 19px;
          margin-bottom: 12px;
        }
        .form-card { margin-bottom: 18px; }
        .form-card h2 { font-size: 17px; margin: 0 0 18px; }
        .form-grid {
          display: grid;
          grid-template-columns: repeat(3,minmax(0,1fr));
          gap: 15px;
        }
        .field { display: flex; flex-direction: column; gap: 8px; }
        .field label { font-size: 13px; color: #52647a; }
        .field input,.field select,.field textarea {
          width: 100%;
          border: 1px solid #d9e1eb;
          border-radius: 8px;
          padding: 11px;
          font-size: 13px;
          background: white;
          color: #20334d;
          min-width: 0;
        }
        .field textarea { min-height: 85px; resize: vertical; }
        .measurements { overflow-x: auto; width: 100%; margin-top: 12px; }
        .measurements table {
          width: 100%;
          min-width: 850px;
          border-collapse: collapse;
          text-align: center;
        }
        .measurements th {
          background: #edf3f9;
          color: #28466b;
          font-size: 12px;
          padding: 13px 9px;
          border: 1px solid #dce5ef;
        }
        .measurements td { border: 1px solid #e1e7ef; padding: 9px; }
        .measurements input {
          width: 100%;
          min-width: 90px;
          border: 1px solid #d9e1eb;
          border-radius: 7px;
          padding: 10px 7px;
          text-align: center;
          font-size: 13px;
        }
        .sample-number { font-weight: bold; color: #28466b; }
        .delete-button {
          border: 0;
          border-radius: 7px;
          background: #fff0f0;
          color: #c0392b;
          padding: 9px 12px;
          font-size: 12px;
        }
        .add-sample {
          background: #1c4773;
          color: white;
          border: 0;
          border-radius: 8px;
          padding: 12px 18px;
          font-size: 13px;
          margin-top: 15px;
        }
        .sample-count { color: #718096; font-size: 12px; margin-top: 12px; }
        @media(max-width:950px) {
          .stats,.lines { grid-template-columns: repeat(2,minmax(0,1fr)); }
          .form-grid { grid-template-columns: repeat(2,minmax(0,1fr)); }
        }
        @media(max-width:650px) {
          .sidebar { position: static; width: 100%; padding: 14px; }
          .brand { padding: 5px 5px 14px; }
          .brand h2 { font-size: 17px; }
          .menu { display: flex; overflow-x: auto; margin-top: 12px; gap: 6px; }
          .menu button { white-space: nowrap; padding: 10px; font-size: 12px; }
          .main { margin: 0; padding: 17px; }
          .topbar h1 { font-size: 19px; }
          .user { font-size: 11px; padding: 8px; }
          .stats,.lines {
            grid-template-columns: repeat(2,minmax(0,1fr));
            gap: 9px;
          }
          .card,.line-card { padding: 13px; }
          .stat-value { font-size: 23px; }
          .welcome { padding: 20px; }
          .form-grid { grid-template-columns: 1fr; }
          .form-card { padding: 14px; }
        }
      `}</style>

      <aside className="sidebar">
        <div className="brand">
          <h2>🏭 نظام إدارة الجودة</h2>
          <p>مصنع البسكويت - آيس كريم</p>
        </div>

        <nav className="menu">
          {menu.map(([id, icon, label]) => (
            <button
              key={id}
              className={page === id ? "active" : ""}
              onClick={() => setPage(id)}
            >
              {icon}　{label}
            </button>
          ))}
        </nav>
      </aside>

      <main className="main">
        <header className="topbar">
          <div>
            <h1>{titles[page]}</h1>
            <p>نظام متابعة ومراقبة جودة الإنتاج</p>
          </div>

          <div style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            flexWrap: "wrap",
          }}>
            <div className="user">
              👤 {session.user.email}
            </div>
            <button className="logout" onClick={handleLogout}>
              تسجيل الخروج
            </button>
          </div>
        </header>

        {page === "dashboard" ? (
          <>
            <section className="welcome">
              <h2>مرحبًا بك في نظام إدارة جودة المصنع</h2>
              <p>
                منصة موحدة لمتابعة جودة المنتج ومراقبة الفحوصات
                والقياسات لجميع خطوط الإنتاج.
              </p>
            </section>

            <h2 className="section-title">ملخص الجودة</h2>
            <section className="stats">
              {[
                ["إجمالي الفحوصات", "—"],
                ["الفحوصات المطابقة", "—"],
                ["الفحوصات غير المطابقة", "—"],
                ["عدد خطوط الإنتاج", "4"],
              ].map(([label, value]) => (
                <div className="card" key={label}>
                  <div className="stat-label">{label}</div>
                  <div className="stat-value">{value}</div>
                  <div className="muted">
                    {label === "عدد خطوط الإنتاج"
                      ? "خطوط المصنع"
                      : "ستظهر البيانات بعد ربط قاعدة البيانات"}
                  </div>
                </div>
              ))}
            </section>

            <h2 className="section-title">حالة خطوط الإنتاج</h2>
            <section className="lines">
              {lines.map((line) => (
                <div className="line-card" key={line}>
                  <h3>🏭 {line}</h3>
                  <span className="status">بانتظار تسجيل البيانات</span>
                </div>
              ))}
            </section>

            <h2 className="section-title">الوصول السريع</h2>
            <section className="actions">
              <button className="action" onClick={() => setPage("inspections")}>
                + تسجيل فحص جديد
              </button>
              <button className="action secondary" onClick={() => setPage("charts")}>
                عرض الرسوم البيانية
              </button>
              <button className="action secondary" onClick={() => setPage("reports")}>
                التقارير
              </button>
            </section>
          </>
        ) : page === "inspections" ? (
          <>
            <section className="form-card">
              <h2>بيانات الفحص الأساسية</h2>
              <div className="form-grid">
                <div className="field">
                  <label>مسؤول الجودة</label>
                  <input type="text" placeholder="اسم مسؤول الجودة" />
                </div>
                <div className="field">
                  <label>وردية العمل</label>
                  <select defaultValue="">
                    <option value="" disabled>اختر الوردية</option>
                    <option>الوردية الأولى</option>
                    <option>الوردية الثانية</option>
                    <option>الوردية الثالثة</option>
                  </select>
                </div>
                <div className="field">
                  <label>خط الإنتاج</label>
                  <select defaultValue="">
                    <option value="" disabled>اختر خط الإنتاج</option>
                    {lines.map((line) => <option key={line}>{line}</option>)}
                  </select>
                </div>
                <div className="field">
                  <label>اسم المنتج</label>
                  <input type="text" defaultValue="بسكويت آيس كريم" />
                </div>
                <div className="field">
                  <label>رقم الدفعة</label>
                  <input type="text" placeholder="رقم الدفعة" />
                </div>
                <div className="field">
                  <label>تاريخ الإنتاج</label>
                  <input type="date" />
                </div>
                <div className="field">
                  <label>نتيجة الاختبار</label>
                  <select defaultValue="">
                    <option value="" disabled>اختر النتيجة</option>
                    <option>مطابق</option>
                    <option>غير مطابق</option>
                    <option>تحت التقييم</option>
                  </select>
                </div>
              </div>
            </section>

            <section className="form-card">
              <h2>جدول قياسات العينات</h2>
              <div className="measurements">
                <table>
                  <thead>
                    <tr>
                      <th>رقم العينة</th>
                      {fixedColumns.map((column) => (
                        <th key={column}>{column}</th>
                      ))}
                      <th>الإجراء</th>
                    </tr>
                  </thead>
                  <tbody>
                    {samples.map((sample, index) => (
                      <tr key={sample.id}>
                        <td className="sample-number">{index + 1}</td>
                        {sample.values.map((value, columnIndex) => (
                          <td key={columnIndex}>
                            <input
                              type="number"
                              step="any"
                              value={value}
                              onChange={(event) =>
                                updateSample(
                                  sample.id,
                                  columnIndex,
                                  event.target.value
                                )
                              }
                            />
                          </td>
                        ))}
                        <td>
                          <button
                            type="button"
                            className="delete-button"
                            onClick={() => deleteSample(sample.id)}
                          >
                            حذف العينة
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <button type="button" className="add-sample" onClick={addSample}>
                + إضافة عينة
              </button>
              <div className="sample-count">
                عدد العينات: {samples.length}
              </div>
            </section>

            <section className="form-card">
              <h2>ملاحظات الفحص</h2>
              <div className="field">
                <label>ملاحظات</label>
                <textarea placeholder="اكتب ملاحظات الفحص هنا..." />
              </div>
            </section>
          </>
        ) : (
          <section className="card empty">
            <strong>{titles[page]}</strong>
            هذا القسم سيتم تجهيزه وربطه بقاعدة البيانات في المرحلة التالية.
          </section>
        )}
      </main>
    </div>
  );
}
