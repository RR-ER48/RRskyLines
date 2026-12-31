import { useEffect, useState } from "react";
import PageNav from "../components/PageNav";
import styles from "./LogIn.module.css";
import { useAuth } from "../context/FakeAuthContext";
import { useNavigate } from "react-router-dom";

export default function LogIn() {
  const [email, setEmail] = useState("ritwik66556@gmail.com");
  const [password, setPassword] = useState("qwerty5567");
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  function handleLogin(e) {
    e.preventDefault();
    if (email && password) login(email, password);
    console.log(isAuthenticated);
  }
  useEffect(
    function () {
      if (isAuthenticated) navigate("/layout", { replace: true });
    },
    [isAuthenticated, navigate],
  );
  return (
    <main>
      <PageNav />
      <form className={styles.form} onSubmit={handleLogin}>
        <div className={styles.row}>
          <label htmlFor="email">Email Address</label>
          <input
            type="email"
            placeholder="xyz@gmail.com"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div className={styles.row}>
          <label htmlFor="password">Password</label>
          <input
            type="password"
            placeholder="eg:abcd1234"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <button className={styles.btnLogin}>Log In</button>
      </form>
    </main>
  );
}

// const success = logIn(email, password);
// if (success) {
//   navigate("/layout");
// }
