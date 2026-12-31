import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/FakeAuthContext";
import Logo from "./Logo";
import styles from "./Profile.module.css";

function Profile() {
  const navigate = useNavigate();
  const { logout } = useAuth();
  const { user } = useAuth();
  function handleLogout() {
    logout();
    navigate("/");
  }
  return (
    <div className={styles.profile}>
      <Logo />
      <div className={styles.user}>
        <p className={styles.welcome}>
          Welcome, <strong>{user?.name}</strong>
        </p>
        <button className={styles.logout} onClick={handleLogout}>
          logout
        </button>
      </div>
    </div>
  );
}

export default Profile;
