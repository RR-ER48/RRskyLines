import { createContext, useContext, useEffect, useState } from "react";
import { useLocalStorageState } from "../components/useLocalStorage";

const FlightContext = createContext();
const BASE_URL = "https://api.aviationstack.com";
const API_KEY = "97678673823583169fb6bdb5cdb377fd";
function FlightProvider({ children }) {
  const [flightData, setFlightData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  // const [tickets, setTickets] = useState([]);
  const [tickets, setTickets] = useLocalStorageState([], "tickets");

  useEffect(function () {
    async function getFlightsDetails() {
      try {
        setIsLoading(true);
        const res = await fetch(`${BASE_URL}/v1/flights?access_key=${API_KEY}`);
        const data = await res.json();
        setFlightData(data.data);
      } catch (error) {
        setError(error);
      } finally {
        setIsLoading(false);
      }
    }
    getFlightsDetails();
  }, []);
  async function createTickets(ticket) {
    setTickets((tickets) => [...tickets, ticket]);
  }

  return (
    <FlightContext.Provider
      value={{
        flightData,
        isLoading,
        error,
        createTickets,
        tickets,
      }}
    >
      {children}
    </FlightContext.Provider>
  );
}
function useFlight() {
  const context = useContext(FlightContext);
  if (context === undefined)
    throw new Error("detail is outside the context provider");
  return context;
}
export { FlightProvider, useFlight };

// https://api.aviationstack.com/v1/flights?access_key=65147c1bc315c54ea4ba2621b7c05638
