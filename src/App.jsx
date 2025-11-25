import { useCallback, useEffect, useState } from "react";
import booksData from "./data/books.json";

import AppRoutes from "./route";
import { ThemeProvider, createTheme } from "@mui/material";
import { BrowserRouter } from "react-router-dom";
import { ClientEnum } from "./ClientEnum";
import useDashboardStore from "./store/useDashBoardStore";

const defaultTheme = createTheme();

function App() {
  const setDashboardColor = useDashboardStore((state) => state.setDashboardColor);
  const setCurrentRole = useDashboardStore((state) => state.setCurrentRole);
  const currentRole = useDashboardStore((state) => state.currentRole);

  const [initialized, setInitialized] = useState(false);

  const syncRoleFromStorage = useCallback(() => {
    if (typeof window === "undefined") {
      setCurrentRole(ClientEnum.GUEST_TYPE);
      return;
    }
    try {
      const currentUserData = JSON.parse(
        localStorage.getItem("currentUserData") || "null"
      );
      if (currentUserData?.role) {
        setCurrentRole(currentUserData.role);
      } else {
        setCurrentRole(ClientEnum.GUEST_TYPE);
      }
    } catch (error) {
      console.error("Failed to parse current user data", error);
      setCurrentRole(ClientEnum.GUEST_TYPE);
    }
  }, [setCurrentRole]);

  useEffect(() => {
    if (localStorage.getItem("userData") === null) {
      const userDataArr = [
        {
          email: "admin",
          password: "admin",
          role: ClientEnum.ADMIN_TYPE,
        },
      ];
      localStorage.setItem("userData", JSON.stringify(userDataArr));
    }
    if (localStorage.getItem("bookData") === null) {
      localStorage.setItem("bookData", JSON.stringify(booksData));
    }
    if (localStorage.getItem("borrowData") === null) {
      localStorage.setItem("borrowData", JSON.stringify([]));
    }

    syncRoleFromStorage();
    setInitialized(true);
  }, [syncRoleFromStorage]);

  useEffect(() => {
    if (!initialized || typeof window === "undefined") {
      return;
    }

    const handleStorageChange = (event) => {
      if (event.key === "currentUserData") {
        syncRoleFromStorage();
      }
    };

    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, [initialized, syncRoleFromStorage]);

  useEffect(() => {
    if (currentRole === ClientEnum.ADMIN_TYPE) {
      setDashboardColor("#031424");
    } else if (currentRole === ClientEnum.USER_TYPE) {
      setDashboardColor("#0a335b");
    } else {
      setDashboardColor("#1976d2");
    }
  }, [currentRole, setDashboardColor]);

  if (!initialized) {
    return null; 
  }

  return (
    <div>
      <ThemeProvider theme={defaultTheme}>
        <BrowserRouter>
          <AppRoutes />
        </BrowserRouter>
      </ThemeProvider>
    </div>
  );
}

export default App;
