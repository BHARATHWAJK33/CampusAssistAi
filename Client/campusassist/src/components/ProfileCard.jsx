function ProfileCard({ onLogout }) {
    const user = JSON.parse(localStorage.getItem("user"));

    if (!user) return null;

    return (
        <div
            style={{
                position: "absolute",
                top: "40px",
                right: "0",
                border: "1px solid #ccc",
                padding: "12px",
                backgroundColor: "#fff",
                boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
                zIndex: 2000,
                minWidth: "180px"
            }}
        >
            <p><strong>{user.name}</strong></p>
            <p>{user.email}</p>
            <button onClick={onLogout}>Logout</button>
        </div>
    );
}

export default ProfileCard;
