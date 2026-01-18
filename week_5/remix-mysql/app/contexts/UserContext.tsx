import { createContext, useContext, type ReactNode } from "react";

export interface User {
  id: number;
  email: string;
  name: string;
  role?: string;
  permissions?: string[];
}

interface UserContextType {
  user: User | null;
  isAuthenticated: boolean;
  hasPermission: (permission: string) => boolean;
  hasRole: (role: string) => boolean;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

interface UserProviderProps {
  children: ReactNode;
  user: User | null;
}

export function UserProvider({ children, user }: UserProviderProps) {
  const isAuthenticated = user !== null;

  const hasPermission = (permission: string): boolean => {
    if (!user || !user.permissions) return false;
    return user.permissions.includes(permission);
  };

  const hasRole = (role: string): boolean => {
    if (!user || !user.role) return false;
    return user.role === role;
  };

  const value: UserContextType = {
    user,
    isAuthenticated,
    hasPermission,
    hasRole,
  };

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
}

export function useUser() {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error("useUser must be used within a UserProvider");
  }
  return context;
}

// Hook riêng để lấy user object, throw error nếu chưa login
export function useRequireUser() {
  const { user, isAuthenticated } = useUser();
  if (!isAuthenticated || !user) {
    throw new Error("User must be authenticated");
  }
  return user;
}
