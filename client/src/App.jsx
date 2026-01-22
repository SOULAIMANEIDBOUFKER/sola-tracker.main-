import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "react-hot-toast";

import Login from "./pages/Login";
import UserLayout from "./pages/UserLayout";
import ProtectedRoute from "./components/ProtectedRoute";

import Dashboard from "./sections/Dashboard";
import AddTransaction from "./sections/AddTransaction";
import Transactions from "./sections/Transactions";
import Budgets from "./sections/Budgets";
import SetBudgets from "./sections/SetBudgets";

import "./i18n";

export default function App() {
  return (
    <>
      <Routes>
        {/* Public */}
        <Route path="/login" element={<Login />} />

        {/* Protected */}
        <Route element={<ProtectedRoute />}>
          <Route element={<UserLayout />}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/add-transactions" element={<AddTransaction />} />
            <Route path="/transactions" element={<Transactions />} />
            <Route path="/budgets" element={<Budgets />} />
            <Route path="/set-budgets" element={<SetBudgets />} />
          </Route>
        </Route>

        {/* fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      <Toaster />
    </>
  );
}
