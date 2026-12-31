import { NavLink } from "react-router-dom";
import styles from "./AppNav.module.css";
function AppNav() {
  return (
    <nav className={styles.nav}>
      <ul>
        <li>
          <NavLink to="bookingTickets">✈️Book Flights Tickets</NavLink>
        </li>
        <li>
          <NavLink to="booked">🎫My Bookings</NavLink>
        </li>
      </ul>
    </nav>
  );
}

export default AppNav;
