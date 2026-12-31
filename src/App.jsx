import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import HomePage from "./pages/HomePage";
import Bookings from "./pages/Bookings";
import LogIn from "./pages/LogIn";
import PageNotFound from "./pages/PageNotFound";
import AboutUs from "./pages/AboutUs";
import { FlightProvider } from "./context/FlightsContext";
import AppLayout from "./pages/AppLayout";
import BookedTickets from "./components/BookedTickets";
import BookTickets from "./components/BookTickets";
import { AuthProvider } from "./context/FakeAuthContext";
import ProtectedRoute from "./pages/ProtectedRoute";

export default function App() {
  return (
    <AuthProvider>
      <FlightProvider>
        <BrowserRouter>
          <Routes>
            <Route index element={<HomePage />} />
            <Route path="about" element={<AboutUs />} />
            <Route path="login" element={<LogIn />} />
            <Route
              path="layout"
              element={
                <ProtectedRoute>
                  <AppLayout />
                </ProtectedRoute>
              }
            />
            <Route path="bookings" element={<Bookings />}>
              <Route index element={<Navigate replace to="bookingTickets" />} />
              <Route path="booked" element={<BookedTickets />} />
              <Route path="bookingTickets" element={<BookTickets />} />
            </Route>
            <Route path="*" element={<PageNotFound />} />
          </Routes>
        </BrowserRouter>
      </FlightProvider>
    </AuthProvider>
  );
}
