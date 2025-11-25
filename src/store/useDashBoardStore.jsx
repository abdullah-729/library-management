import { create } from "zustand";
import { ClientEnum } from "../ClientEnum";

const getInitialRole = () => {
  if (typeof window === "undefined") {
    return ClientEnum.GUEST_TYPE;
  }
  try {
    const rawValue = localStorage.getItem("currentUserData");
    if (!rawValue) {
      return ClientEnum.GUEST_TYPE;
    }
    const parsedValue = JSON.parse(rawValue);
    return parsedValue?.role ?? ClientEnum.GUEST_TYPE;
  } catch (error) {
    console.error("Failed to read current user role from storage", error);
    return ClientEnum.GUEST_TYPE;
  }
};

const useDashboardStore = create((set) => ({
  dashboardText: "All Books",
  currentRole: getInitialRole(),
  dashboardColor: "#1976d2",
  setDashboardText: (text) => set({ dashboardText: text }),
  setDashboardColor: (color) => set({ dashboardColor: color }),
  setCurrentRole: (role) => set({ currentRole: role ?? ClientEnum.GUEST_TYPE }),
}));
export default useDashboardStore;
