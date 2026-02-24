import { useState } from "react";
import { Link } from "react-router-dom";
import ProfileCard from "./ProfileCard";

function Navbar() {
  const [show, setShow] = useState(false);

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "/login";
  };

  return (
    <div
      style={{
         padding: "12px 24px",
    display: "flex",
    justifyContent: "space-between",
    borderBottom: "1px solid #ddd",
    position: "relative",
    zIndex: 1000
      }}
    >
      <h3>CampusAssist</h3>

      <div style={{ display: "flex", gap: "16px", alignItems: "center" }}>
        <Link to="/">Home</Link>
        <Link to="/notes">Notes</Link>
        <Link to="/my-notes">My Notes</Link>
        <Link to="/upload">Upload Note</Link>
        <Link to="/lost-found">Lost & Found</Link>

        <div
          onMouseEnter={() => setShow(true)}
          onMouseLeave={() => setShow(false)}
          style={{ cursor: "pointer" }}
        >
          👤
          {show && <ProfileCard onLogout={logout} />}
        </div>
      </div>
    </div>
  );
}



export default Navbar;
