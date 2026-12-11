import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

function Navbar() {

    const {
        user,
        logout,
        isAuthenticated
    } = useAuth();

    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/");
    }

    return (
        <div>
        <nav className="navbar px-5 mt-2">

            <Link to="/" className="navbar-brand">
                Home
            </Link>

            <Link to="/events" className="navbar-brand">
                Events
            </Link>

            {!isAuthenticated && (
                <>
                    <Link to="/login" className="navbar-brand">
                        Login
                    </Link>

                    <Link to="/register" className="navbar-brand">
                        Register
                    </Link>
                </>
            )}

            {isAuthenticated &&
             user?.role === "student" && (
                <>
                    <Link to="/my-registrations" className="navbar-brand">
                        My Registrations
                    </Link>
                </>
            )}

            {isAuthenticated &&
             user?.role === "organizer" && (
                <>
                    <Link to="/create-event" className="navbar-brand">
                        Create Event
                    </Link>
                    <Link to="/my-events" className="navbar-brand">
                        My Events
                    </Link>
                </>
            )}

            {isAuthenticated && (
                <button onClick={handleLogout} className="btn btn-outline-danger">
                    Logout
                </button>
            )}

        </nav>
        <hr/>
        </div>
    );
}

export default Navbar;