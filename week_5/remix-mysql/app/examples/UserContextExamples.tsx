// Example: Component sử dụng UserContext để kiểm tra permission

import { useUser, useRequireUser } from "~/contexts/UserContext";
import { redirect } from "react-router";

// Ví dụ 1: Component hiển thị thông tin user
export function UserProfile() {
  const { user, isAuthenticated } = useUser();

  if (!isAuthenticated) {
    return <p>Vui lòng đăng nhập</p>;
  }

  return (
    <div>
      <h2>Thông tin người dùng</h2>
      <p>Email: {user?.email}</p>
      <p>Tên: {user?.name}</p>
      <p>Role: {user?.role || "User"}</p>
    </div>
  );
}

// Ví dụ 2: Component yêu cầu user đã login
export function Dashboard() {
  const user = useRequireUser(); // Throw error nếu chưa login

  return (
    <div>
      <h1>Dashboard của {user.name}</h1>
      <p>Chào mừng trở lại!</p>
    </div>
  );
}

// Ví dụ 3: Component kiểm tra permission
export function AdminPanel() {
  const { user, isAuthenticated, hasPermission, hasRole } = useUser();

  if (!isAuthenticated) {
    return <p>Vui lòng đăng nhập</p>;
  }

  // Kiểm tra role
  if (!hasRole("admin")) {
    return <p>Bạn không có quyền truy cập trang này</p>;
  }

  // Kiểm tra specific permission
  const canDeleteUser = hasPermission("delete_user");
  const canEditUser = hasPermission("edit_user");

  return (
    <div>
      <h1>Admin Panel</h1>
      <p>Xin chào, {user?.name}</p>
      
      {canEditUser && (
        <button>Chỉnh sửa người dùng</button>
      )}
      
      {canDeleteUser && (
        <button>Xóa người dùng</button>
      )}
    </div>
  );
}

// Ví dụ 4: Protected Route với loader
export async function adminLoader({ request }: any) {
  // Import từ session.server để check ở server-side
  const { requireUserId } = await import("~/services/session.server");
  const userId = await requireUserId(request);
  
  // Import prisma
  const prisma = (await import("~/utils/db.server")).default;
  
  // Có thể thêm logic kiểm tra role/permission ở đây
  const user = await prisma.user.findUnique({
    where: { id: userId },
  });
  
  // Kiểm tra role (khi đã thêm field role vào database)
  // if (user?.role !== "admin") {
  //   throw redirect("/");
  // }
  
  // Tạm thời check bằng email hoặc id
  if (!user || user.email !== "admin@example.com") {
    throw redirect("/");
  }
  
  return { user };
}
