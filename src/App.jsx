
import React, { useState } from "react";

export default function App() {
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

  return (
    <div dir="rtl" className="app">
      <style>{`
        * { box-sizing: border-box; }
        body { margin: 0; font-family: Arial, sans-serif; background: #f3f6fa; }
        button { font-family: inherit; cursor: pointer; }
        .app { min-height: 100vh; color: #20334d; }
        .sidebar {
          position: fixed; right: 0; top: 0; bottom: 0;
          width: 245px; background: #142d4e; color: white;
          padding: 25px 16px; z-index: 5;
        }
        .brand { padding: 8px 10px 25px; border-bottom: 1px solid #ffffff25; }
        .brand h2 { font-size: 19px; margin: 0 0 9px; }
        .brand p { color: #b8c8dc; font-size: 12px; margin: 0; }
        .menu { margin-top: 25px; display: grid; gap: 9px; }
        .menu button {
          border: 0; border-radius: 9px; padding: 13px 12px;
          text-align: right; color: #dce6f2; background: transparent;
          font-size: 14px;
        }
        .menu button.active, .menu button:hover { background: #28466b; color: white; }
        .main { margin-right: 245px; padding: 28px; }
        .topbar { display: flex; justify-content: space-between; align-items: center; gap: 12px; margin-bottom: 28px; }
        .topbar h1 { font-size: 24px; margin: 0; }
        .topbar p { color: #718096; font-size: 13px; margin: 8px 0 0; }
        .user { background: white; border: 1px solid #e5eaf0; padding: 10px 15px; border-radius: 10px; font-size: 13px; }
        .welcome { background: linear-gradient(110deg,#173b65,#285b87); color: white; padding: 25px; border-radius: 15px; margin-bottom: 23px; }
        .welcome h2 { margin: 0 0 10px; font-size: 21px; }
        .welcome p { margin: 0; color: #d5e3f1; font-size: 14px; line-height: 1.8; }
        .section-title { font-size: 17px; margin: 26px 0 15px; }
        .stats { display: grid; grid-template-columns: repeat(4,minmax(0,1fr)); gap: 14px; }
        .card { background: white; border: 1px solid #e7ecf2; border-radius: 13px; padding: 19px; }
        .stat-label { color: #718096; font-size: 13px; }
        .stat-value { font-size: 27px; font-weight: bold; margin: 14px 0 7px; color: #173b65; }
        .muted { color: #8794a5; font-size: 11px; }
        .lines { display: grid; grid-template-columns: repeat(4,minmax(0,1fr)); gap: 14px; }
        .line-card { background: white; border: 1px solid #e7ecf2; border-radius: 13px; padding: 18px; }
        .line-card h3 { font-size: 15px; margin: 0 0 15px; }
        .status { display: inline-block; background: #eef2f7; color: #65758a; border-radius: 20px; padding: 6px 10px; font-size: 11px; }
        .actions { display: flex; flex-wrap: wrap; gap: 12px; }
        .action { background: #1c4773; color: white; border: 0; border-radius: 9px; padding: 13px 18px; font-size: 13px; }
        .action.secondary { background: white; color: #1c4773; border: 1px solid #cbd7e5; }
        .empty { text-align: center; padding: 55px 20px; color: #718096; }
        .empty strong { display: block; color: #20334d; font-size: 19px; margin-bottom: 12px; }
        @media(max-width:950px) {
          .stats,.lines { grid-template-columns: repeat(2,minmax(0,1fr)); }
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
          .stats { grid-template-columns: repeat(2,minmax(0,1fr)); gap: 9px; }
          .lines { grid-template-columns: repeat(2,minmax(0,1fr)); gap: 9px; }
          .card,.line-card { padding: 13px; }
          .stat-value { font-size: 23px; }
          .welcome { padding: 20px; }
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
          <div className="user">👤 مسؤول الجودة</div>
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
