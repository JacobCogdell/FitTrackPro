import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Workouts from "./pages/Workouts";
import Profile from "./pages/Profile";
import ProtectedRoute from "./components/ProtectedRoute";
import AddWorkout from "./pages/AddWorkout";
import Nutrition from "./pages/Nutrition";
import AddNutrition from "./pages/AddNutrition";
import Goals from "./pages/Goals";
import Weights from "./pages/Weights";
import AddWeight from "./pages/AddWeight";

function App() {
  return (
    <Router>
      <Header />

      <Routes>
        <Route path="/" element={<Login />} />

        <Route
          path="/register"
          element={<Register />}
        />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/workouts"
          element={
            <ProtectedRoute>
              <Workouts />
            </ProtectedRoute>
          }
        />

        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />
        
        <Route
          path="/workouts/new"
          element={
            <ProtectedRoute>
              <AddWorkout />
            </ProtectedRoute>
          }
        />

        <Route
          path="/nutrition"
          element={
            <ProtectedRoute>
              <Nutrition />
            </ProtectedRoute>
          }
        />

        <Route
          path="/nutrition/new"
          element={
            <ProtectedRoute>
              <AddNutrition />
            </ProtectedRoute>
          }
        />

        <Route
          path="/goals"
          element={
            <ProtectedRoute>
              <Goals />
            </ProtectedRoute>
          }
        />

        <Route
          path="/weights"
          element={
            <ProtectedRoute>
              <Weights />
            </ProtectedRoute>
          }
        />

        <Route
          path="/weights/new"
          element={
            <ProtectedRoute>
              <AddWeight />
            </ProtectedRoute>
          }
        />
        
      </Routes>

      <Footer />
    </Router>
  );
}

export default App;