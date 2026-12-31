import { Link } from "react-router-dom";
import { useFlight } from "../context/FlightsContext";
import styles from "./FlightDetail.module.css";
import Flights from "./Flights";

import Spinner from "./Spinner";

function FlightDetail() {
  const { flightData, isLoading } = useFlight();

  if (isLoading) return <Spinner />;
  // console.log(flightData);
  return (
    <div className={styles.container}>
      <div className={styles.bookings}>
        <h1 className={styles.heading}>
          Today's <span>Flight Details</span>
        </h1>
        <Link to="/bookings" className={styles.bookingBtn}>
          Go to Bookings <span>→</span>
        </Link>
      </div>
      <ul>
        {flightData?.map((data) => (
          <Flights data={data} key={data.flight.number} />
        ))}
      </ul>
    </div>
  );
}

export default FlightDetail;
