import styles from "./Tickets.module.css";
function Tickets({ ticket }) {
  return (
    <li className={styles.ticket}>
      <p className={styles.message}>
        {ticket.title} {ticket.firstName} {ticket.lastName} your ticket is
        booked from {ticket.from} to {ticket.to}.
      </p>
      <div className={styles.details}>
        <div>
          <span>PASSENGER NAME</span>
          <p>
            {ticket.lastName}/{ticket.firstName}/{ticket.title}
          </p>
        </div>

        <div>
          <span>SEAT CLASS</span>
          <p>{ticket.reservation}</p>
        </div>

        <div>
          <span>PAYMENT METHOD</span>
          <p>{ticket.payment}</p>
        </div>
        <div>
          <span>DEPARTURE DATE</span>
          <p>{new Date(ticket.date).toLocaleDateString("en-IN")}</p>
        </div>
      </div>

      <div className={styles.divider}></div>
      <div className={styles.route}>
        <div>
          <span>FROM</span>
          <h2>{ticket.from}</h2>
        </div>

        <div className={styles.flight}>
          ✈<div className={styles.line}></div>
        </div>

        <div>
          <span>TO</span>
          <h2>{ticket.to}</h2>
        </div>
      </div>

      <div className={styles.footer}>
        <span>Thank you for choosing RRskyLines!</span>
        <span>Happy Journey ✈</span>
      </div>
    </li>
  );
}

export default Tickets;
