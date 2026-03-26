// routes/AppRoutes.tsx
import { Routes, Route, Navigate, useNavigate } from "react-router-dom";
import LoginPage from "../pages/LoginPage";
import DashboardPage from "../pages/Dashboard";
import AlunosPage from "../pages/AlunosPage";
import DashboardLayout from "../components/Dashboard/DashboardLayout";

interface Props {
  loggedIn: boolean;
  setLoggedIn: (value: boolean) => void;
}

const AppRoutes: React.FC<Props> = ({ loggedIn, setLoggedIn }) => {
  const navigate = useNavigate();

  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" />} />

      <Route
        path="/login"
        element={
          loggedIn ? (
            <Navigate to="/inicio" />
          ) : (
            <LoginPage onLogin={() => setLoggedIn(true)} />
          )
        }
      />

      <Route
        element={loggedIn ? <DashboardLayout /> : <Navigate to="/login" />}
      >
        <Route path="/inicio" element={<DashboardPage />} />
        <Route
          path="/alunos"
          element={
            loggedIn ? (
              <AlunosPage onNovo={() => navigate("/alunos/novo")} />
            ) : (
              <Navigate to="/login" />
            )
          }
        />
      </Route>
    </Routes>
  );
};

export default AppRoutes;
