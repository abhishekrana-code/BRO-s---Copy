import Sidebar from "../components/Sidebar";
import Header from "../components/Header";

export default function FacultyLayout({ children }) {
  return (
    <div className="layout">
      <Sidebar role="faculty" />
      <div className="main">
        <Header role="faculty" />
        <div className="page-content">{children}</div>
      </div>
    </div>
  );
}
