import { Link, Outlet } from "react-router-dom";
import AppNav from "../components/AppNav";
import PageNav from "../components/PageNav";
import { useAuth } from "../context/FakeAuthContext";
import Message from "../components/Message";

function Bookings() {
  const { isAuthenticated } = useAuth();
  return (
    <div>
      {isAuthenticated ? (
        <>
          {" "}
          <PageNav />
          <AppNav />
          <Outlet />
        </>
      ) : (
        <>
          <Message message={"You are not Log In,Please Log In First"} />
          <Link to="/login" className="bookLogin">
            Go to Log In Page <span>→</span>
          </Link>
        </>
      )}
    </div>
  );
}

export default Bookings;
