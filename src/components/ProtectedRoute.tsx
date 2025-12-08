// ProtectedRoute.tsx

import { Navigate } from "react-router-dom";

interface ProtectedRouteProps {
  children: React.ReactNode;
}

export default function ProtectedRoute({
  children,
}: ProtectedRouteProps) {
  const sessionUser = !!sessionStorage.getItem("user");

  
  if (!sessionUser) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
}
