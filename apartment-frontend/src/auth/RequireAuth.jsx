import { Navigate } from "react-router-dom"; 
import { useAuth } from "./AuthContext"; 

export default function RequireAuth({ children, allowedRoles }) {
  const { user, token } = useAuth(); 

  
  if (!token) {
    return <Navigate to="/login" replace />; 
  }

  
  if (allowedRoles && allowedRoles.length > 0) {
    const role = String(user?.role || "").toUpperCase(); 

    
    if (!allowedRoles.includes(role)) {
      return <Navigate to="/user" replace />; 
    }
  }

  
  return children;
}
