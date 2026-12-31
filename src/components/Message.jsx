import Logo from "./Logo";
import styles from "./Message.module.css";

function Message({ message }) {
  return (
    <>
      <Logo />
      <p className={styles.message}>
        <span role="img">👋</span> {message}
      </p>
    </>
  );
}

export default Message;
