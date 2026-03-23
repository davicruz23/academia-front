import React, { useState } from "react";
import LoginPage from "./pages/LoginPage";
import DashboardPage from "./pages/Dashboard";

const App: React.FC = () => {
  const [loggedIn, setLoggedIn] = useState<boolean>(false);

  return loggedIn
    ? <DashboardPage />
    : <LoginPage onLogin={() => setLoggedIn(true)} />;
};

export default App;
