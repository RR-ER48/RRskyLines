import { useState } from "react";
import styles from "./BookTickets.module.css";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { useFlight } from "../context/FlightsContext";
import { useNavigate } from "react-router-dom";
// const formatDate = (date) =>
//   new Intl.DateTimeFormat("en", {
//     day: "numeric",
//     month: "long",
//     year: "numeric",
//     // weekday: "long",
//   }).format(new Date(date));
function BookTickets() {
  const [date, setDate] = useState(new Date());
  const [title, setTitle] = useState("Mr.");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [email, setEmail] = useState("");
  const [mobNum, setMobNum] = useState();
  const [payment, setPayment] = useState("upi");
  const [reservation, setReservation] = useState("Classic");
  const { createTickets } = useFlight();
  const navigation = useNavigate();
  function handleSubmit(e) {
    e.preventDefault();
    if (
      !date ||
      !title ||
      !firstName ||
      !lastName ||
      !from ||
      !to ||
      !email ||
      !mobNum ||
      !payment ||
      !reservation
    )
      return; //gaurd clause
    const newform = {
      title,
      firstName,
      lastName,
      from,
      to,
      email,
      mobNum,
      date,
      payment,
      reservation,
      ticketID: crypto.randomUUID(),
    };
    createTickets(newform);
    navigation("/bookings/booked");
  }

  return (
    <div className={styles.bookingContainer}>
      <h2>Book Flight Tickets</h2>
      <p>Enter your passenger details to continue.</p>
      <form className={styles.form} onSubmit={handleSubmit}>
        <div className={styles.bookingForm}>
          <div className={styles.formGroup}>
            <label htmlFor="title">Title</label>
            <select
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            >
              <option value="Mr.">Mr.</option>
              <option value="Ms.">Ms.</option>
              <option value="Mrs.">Mrs.</option>
            </select>
          </div>
          <div className={styles.formGroup}>
            <label htmlFor="firstName">First Name</label>
            <input
              type="text"
              id="firstName"
              placeholder="eg:Jonas"
              onChange={(e) => setFirstName(e.target.value)}
            />
          </div>
          <div className={styles.formGroup}>
            <label htmlFor="lastName">Last Name</label>
            <input
              type="text"
              id="lastName"
              placeholder="eg:schmedtmann"
              onChange={(e) => setLastName(e.target.value)}
            />
          </div>
        </div>
        <div className={styles.bookingForm}>
          <div className={styles.formGroup}>
            <label htmlFor="from">From</label>
            <input
              type="text"
              id="from"
              placeholder="eg:pune"
              onChange={(e) => setFrom(e.target.value)}
            />
          </div>
          <div className={styles.formGroup}>
            <label htmlFor="to">To</label>
            <input
              type="text"
              id="to"
              placeholder="eg:mumbai"
              onChange={(e) => setTo(e.target.value)}
            />
          </div>
        </div>
        <div className={styles.bookingForm}>
          <div className={styles.formGroup}>
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              placeholder="eg:xyz@gamil.com"
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className={styles.formGroup}>
            <label htmlFor="number">Mobile Number</label>
            <input
              type="number"
              id="number"
              placeholder="eg:9876543211"
              onChange={(e) => setMobNum(e.target.value)}
            />
          </div>
        </div>
        <div className={styles.bookingForm}>
          <div className={styles.formGroup}>
            <label htmlFor="date">Departure date</label>
            <DatePicker
              id="date"
              onChange={(date) => setDate(date)}
              selected={date}
              dateFormat="dd/MM/yyyy"
            />
          </div>
        </div>
        <div className={styles.bookingForm}>
          <div className={styles.formGroup}>
            <label htmlFor="payment">Payment Method:</label>
            <select
              id="payment"
              value={payment}
              onChange={(e) => setPayment(e.target.value)}
            >
              <option value="upi">UPI</option>
              <option value="Card">CARD</option>
              <option value="NET BANKING">NET BANKING</option>
              <option value="Pay Later">PAY LATER</option>
            </select>
          </div>
          <div className={styles.formGroup}>
            <label htmlFor="package">Package:</label>
            <select
              id="package"
              value={reservation}
              onChange={(e) => setReservation(e.target.value)}
            >
              <option value="Classic">Classic</option>
              <option value="Student">Student(only Hand Bag)</option>
              <option value="Premium">Premium</option>
              <option value="Business class">Business class</option>
            </select>
          </div>
        </div>
        <button className={styles.continueBtn}>Submit</button>
      </form>
    </div>
  );
}

export default BookTickets;
