import { useState } from "react";
import MainLayout from "./MainLayout";
import Dashboard from "./Dashboard";

// Placeholder pages for other nav items
function ComingSoon({ pageName, darkMode }) {
  return (
    <div className="flex flex-col items-center justify-center h-96 gap-4">
      <div className={`text-6xl font-bold ${darkMode ? "text-slate-700" : "text-slate-200"}`}
        style={{ fontFamily: "'Syne', sans-serif" }}>
        {pageName}
      </div>
      <p className="text-slate-500 text-sm">This page is coming soon.</p>
    </div>
  );
}

export default function App() {
  const [activePage, setActivePage] = useState("dashboard");

  return (
    <MainLayout activePage={activePage} setActivePage={setActivePage}>
      {({ darkMode }) => {
        switch (activePage) {
          case "dashboard": return <Dashboard darkMode={darkMode} />;
          case "analytics": return <ComingSoon pageName="Analytics" darkMode={darkMode} />;
          case "orders": return <ComingSoon pageName="Orders" darkMode={darkMode} />;
          case "users": return <ComingSoon pageName="Users" darkMode={darkMode} />;
          case "products": return <ComingSoon pageName="Products" darkMode={darkMode} />;
          case "settings": return <ComingSoon pageName="Settings" darkMode={darkMode} />;
          default: return <Dashboard darkMode={darkMode} />;
        }
      }}
    </MainLayout>
  );
}
