import Sidebar from "../components/Sidebar";
import Header from "../components/Header";

export default function AdminLayout({ children }) {
  return (
    <div className="layout">
      <Sidebar role="admin" />
      <div className="main">
        <Header role="admin" />
        <div className="page-content">{children}</div>
      </div>
    </div>
  );
}
