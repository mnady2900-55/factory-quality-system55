import React from "react";

export default function App() {
  return (
    <div dir="rtl" style={{
      minHeight: "100vh",
      background: "#f3f6fa",
      fontFamily: "Arial, sans-serif",
      padding: "24px"
    }}>
      <header style={{
        background: "#142d4e",
        color: "white",
        padding: "24px",
        borderRadius: "12px"
      }}>
        <h1>نظام إدارة جودة مصنع البسكويت</h1>
        <p>نظام مراقبة الجودة وسلامة الغذاء</p>
      </header>

      <main style={{
        background: "white",
        marginTop: "24px",
        padding: "24px",
        borderRadius: "12px"
      }}>
        <h2>مرحبًا بك في نظام الجودة</h2>
        <p>تم تجهيز التطبيق بنجاح، وجارٍ استكمال صفحات النظام.</p>
      </main>
    </div>
  );
}
