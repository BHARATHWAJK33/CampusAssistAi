import api from "../services/api";

function Login() {
  const login = async () => {
    const res = await api.post("/auth/login", {
      email: "test@example.com",
      password: "123456",
    });

    localStorage.setItem("token", res.data.token);
    localStorage.setItem("user", JSON.stringify(res.data.user));

    window.location.href = "/";
  };

  return (
    <div style={{ padding: "40px" }}>
      <h2>Login Page</h2>
      <button onClick={login}>Login</button>
    </div>
  );
}

export default Login;
