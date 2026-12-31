import { Link } from "react-router-dom";
import styles from "./Logo.module.css";
function Logo() {
  return (
    <div>
      <Link to="/">
        <img src="/Logo.png" alt="RRskyLines logo" className={styles.logo} />
      </Link>
    </div>
  );
}

export default Logo;
