import { Navigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";

export default function ProtectedRoute({ children }) {
  const token = localStorage.getItem("token");

  // 无 token → 直接跳转
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  try {
    const info = jwtDecode(token);
    const now = Date.now() / 1000;

    // token 有效 → 放行
    if (info.exp > now) {
      return children;
    }
  } catch {
    localStorage.clear();
  }

  // token 过期 / 无效 → 清理并跳转
  localStorage.clear();
  return <Navigate to="/login" replace />;
}
