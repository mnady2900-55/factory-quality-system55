
import React, { useState } from "react";
import {
  LayoutDashboard,
  ClipboardList,
  ChartNoAxesCombined,
  FileText,
  Settings,
  Users,
  Menu,
  Bell,
  Search,
  Package,
  Activity,
  ShieldCheck,
  ChevronLeft
} from "lucide-react";

const menuItems = [
  { id: "dashboard", label: "لوحة التحكم", icon: LayoutDashboard },
  { id: "inspection", label: "فحوصات الجودة", icon: ClipboardList },
  { id: "charts", label: "الرسوم البيانية", icon: ChartNoAxesCombined },
  { id: "reports", label: "التقارير", icon: FileText },
  { id: "products", label: "المنتجات", icon: Package },
  { id: "users", label: "المستخدمون", icon: Users },
  { id: "settings", label: "الإعدادات", icon: Settings }
];

function App() {
  const [activePage, setActivePage] = useState("dashboard");
  const [menuOpen, setMenuOpen] = useState(false);

  const activeItem = menuItems.find(item => item.id === activePage);

  return (
    <div className="app-container" dir="rtl">

      <aside className={`sidebar ${menuOpen ? "open" : ""}`}>
        <div className="brand">
          <div className="brand-icon">
            <ShieldCheck size={28} />
          </div>
          <div>
            <h2>نظام الجودة</h2>
            <span>إدارة ومراقبة الجودة</span>
          </div>
        </div>

        <div className="menu-title">القائمة الرئيسية</div>

        <nav>
          {menuItems.map(item => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                className={`menu-item ${activePage === item.id ? "active" : ""}`}
                onClick={() => {
                  setActivePage(item.id);
                  setMenuOpen(false);
                }}
              >
                <Icon size={20} />
                <span>{item.label}</span>
                <ChevronLeft size={16} />
              </button>
            );
          })}
        </nav>

        <div className="sidebar-footer">
          <Activity size={18} />
          <span>نظام إدارة الجودة</span>
        </div>
      </aside>

      <main className="main-content">

        <header className="topbar">
          <button
            className="mobile-menu"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <Menu size={24} />
          </button>

          <div className="page-heading">
            <h1>{activeItem?.label}</h1>
            <p>مرحباً بك في نظام إدارة جودة المصنع</p>
          </div>

          <div className="top-actions">
            <button className="icon-button">
              <Search size={20} />
            </button>
            <button className="icon-button">
              <Bell size={20} />
            </button>
            <div className="user-avatar">QC</div>
          </div>
        </header>

        {activePage === "dashboard" ? (
          <section className="dashboard">

            <div className="welcome-banner">
              <div>
                <span>QUALITY MANAGEMENT SYSTEM</span>
                <h2>مرحباً بك في لوحة الجودة</h2>
                <p>
                  تابع عمليات الفحص والإنتاج ومؤشرات الجودة
                  من مكان واحد.
                </p>
              </div>
              <ShieldCheck size={75} />
            </div>

            <div className="section-heading">
              <h2>ملخص الجودة</h2>
              <span>نظرة عامة على النظام</span>
            </div>

            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-icon blue">
                  <ClipboardList size={24} />
                </div>
                <span>إجمالي سجلات الفحص</span>
                <strong>0</strong>
                <small>سجلات محفوظة</small>
              </div>

              <div className="stat-card">
                <div className="stat-icon green">
                  <ShieldCheck size={24} />
                </div>
                <span>نتائج مطابقة</span>
                <strong>0</strong>
                <small>نتائج مطابقة للمواصفات</small>
              </div>

              <div className="stat-card">
                <div className="stat-icon orange">
                  <Activity size={24} />
                </div>
                <span>حالات عدم المطابقة</span>
                <strong>0</strong>
                <small>تحتاج إلى متابعة</small>
              </div>

              <div className="stat-card">
                <div className="stat-icon purple">
                  <Package size={24} />
                </div>
                <span>المنتجات</span>
                <strong>0</strong>
                <small>منتجات مسجلة</small>
              </div>
            </div>

            <div className="section-heading">
              <h2>الوصول السريع</h2>
              <span>اختر القسم المطلوب</span>
            </div>

            <div className="quick-grid">
              {menuItems.slice(1, 5).map(item => {
                const Icon = item.icon;
                return (
                  <button
                    className="quick-card"
                    key={item.id}
                    onClick={() => setActivePage(item.id)}
                  >
                    <Icon size={27} />
                    <strong>{item.label}</strong>
                    <ChevronLeft size={18} />
                  </button>
                );
              })}
            </div>

            <div className="empty-state">
              <ClipboardList size={35} />
              <h3>لا توجد سجلات حتى الآن</h3>
              <p>
                ابدأ بإضافة أول سجل فحص جودة ليظهر هنا.
              </p>
              <button
                className="primary-button"
                onClick={() => setActivePage("inspection")}
              >
                بدء فحص جديد
              </button>
            </div>

          </section>
        ) : (
          <section className="page-placeholder">
            <div className="placeholder-icon">
              {activeItem && <activeItem.icon size={38} />}
            </div>
            <h2>{activeItem?.label}</h2>
            <p>سيتم تجهيز هذا القسم وربطه بباقي النظام في مراحل التنفيذ القادمة.</p>
            <button
              className="primary-button"
              onClick={() => setActivePage("dashboard")}
            >
              العودة للوحة التحكم
            </button>
          </section>
        )}

        <footer className="footer">
          نظام إدارة جودة المصنع © 2026
        </footer>

      </main>
    </div>
  );
}

export default App;
