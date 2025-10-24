import { useLocalStorage } from "@uidotdev/usehooks";
import jwtDecode from "jwt-decode";
import { Navigate, useLocation } from "react-router-dom";

export default function ProtectedRoute({ children, allowedRoles = [] }) {
  const [token] = useLocalStorage("token", null);
  const location = useLocation();

  if (!token)
    return <Navigate to="/login" replace state={{ from: location }} />;

  try {
    const user = jwtDecode(token);
    if (allowedRoles.length && !allowedRoles.includes(user.role)) {
      return <Navigate to="/unauthorized" replace />;
    }
  } catch {
    return <Navigate to="/login" replace />;
  }
  return children;
}
