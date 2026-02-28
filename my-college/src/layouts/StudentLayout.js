import Sidebar from "../components/Sidebar";
import Header from "../components/Header";

export default function StudentLayout({ children }) {
  return (
    <div className="layout">
      <Sidebar role="student" />
      <div className="main">
        <Header role="student" />
        <div className="page-content">{children}</div>
      </div>
    </div>
  );
}
