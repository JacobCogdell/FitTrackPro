import { Link } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

function Header() {
  const { isAuthenticated, logout } = useAuth();

  return (
    <header>
      <h1>FitTrack Pro</h1>

      <nav className="app-nav">
        {isAuthenticated ? (
          <>
            <Link to="/dashboard">Dashboard</Link>{" | "}
            <Link to="/workouts">Workouts</Link>{" | "}
            <Link to="/workouts/new">Add Workout</Link>{" | "}
            <Link to="/nutrition">Nutrition</Link>{" | "}
            <Link to="/nutrition/new">Add Meal</Link>{" | "}
            <Link to="/weights">Weights</Link>{" | "}
            <Link to="/weights/new">Add Weight</Link>{" | "}
            <Link to="/goals">Goals</Link>{" | "}
            <Link to="/profile">Profile</Link>{" | "}
            <button onClick={logout}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/">Login</Link>{" | "}
            <Link to="/register">Register</Link>
          </>
        )}
      </nav>
    </header>
  );
}

export default Header;