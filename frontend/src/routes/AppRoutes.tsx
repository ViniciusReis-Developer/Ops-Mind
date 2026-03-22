import { Route, Routes } from "react-router-dom";
import AppLayout from "../components/layout/AppLayout";
import RoleRoute from "./RoleRoute";
import DashboardPage from "../pages/DashboardPage";
import UsersPage from "../pages/UsersPage";
import TeamsPage from "../pages/TeamsPage";
import CategoriesPage from "../pages/CategoriesPage";
import TicketsPage from "../pages/TicketsPage";
import MyTicketsPage from "../pages/MyTicketsPage";
import CreateTicketPage from "../pages/CreateTicketPage";
import TicketDetailsPage from "../pages/TicketDetailsPage";

export default function AppRoutes() {
  return (
    <AppLayout>
      <Routes>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />

        <Route
          path="/users"
          element={
            <RoleRoute allowedRoles={["admin"]}>
              <UsersPage />
            </RoleRoute>
          }
        />

        <Route
          path="/teams"
          element={
            <RoleRoute allowedRoles={["admin"]}>
              <TeamsPage />
            </RoleRoute>
          }
        />

        <Route
          path="/categories"
          element={
            <RoleRoute allowedRoles={["admin"]}>
              <CategoriesPage />
            </RoleRoute>
          }
        />

        <Route
          path="/tickets"
          element={
            <RoleRoute allowedRoles={["admin", "analista"]}>
              <TicketsPage />
            </RoleRoute>
          }
        />

        <Route
          path="/my-tickets"
          element={
            <RoleRoute allowedRoles={["solicitante"]}>
              <MyTicketsPage />
            </RoleRoute>
          }
        />

        <Route
          path="/create-ticket"
          element={
            <RoleRoute allowedRoles={["solicitante"]}>
              <CreateTicketPage />
            </RoleRoute>
          }
        />

        <Route
          path="/tickets/:id"
          element={
            <RoleRoute allowedRoles={["admin", "analista", "solicitante"]}>
              <TicketDetailsPage />
            </RoleRoute>
          }
        />
      </Routes>
    </AppLayout>
  );
}