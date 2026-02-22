import { Navigate, Outlet } from "react-router-dom";

const PrivateRoute = () => {
  const isAuthenticated = localStorage.getItem("user_id"); // Check if the user is authenticated (you can use cookies or JWT token as well)

  if (!isAuthenticated) {
    // Redirect to login page if not authenticated
    return <Navigate to='/login' />;
  }

  return <Outlet />; // Render the child routes if authenticated
};

export default PrivateRoute;
