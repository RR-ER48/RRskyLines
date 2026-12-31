import { useFlight } from "../context/FlightsContext";
import Tickets from "./Tickets";
import styles from "./BookedTickets.module.css";
function BookedTickets() {
  const { tickets } = useFlight();
  console.log(tickets);
  console.log(tickets);
  return (
    <div className={styles.container}>
      <h2 className={styles.heading}>
        Your confirm <span>Tickets</span>
      </h2>
      {tickets.length === 0 ? (
        <p> You haven't booked any tickets yet.</p>
      ) : (
        <ul className={styles.ul}>
          {tickets.map((ticket) => (
            <Tickets ticket={ticket} key={ticket.ticketID} />
          ))}
        </ul>
      )}
    </div>
  );
}

export default BookedTickets;
