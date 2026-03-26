import React, { useState } from "react";
import { BrowserRouter } from "react-router-dom";
import AppRoutes from "./routes/AppRoutes";

const App: React.FC = () => {
  const [loggedIn, setLoggedIn] = useState<boolean>(false);

  return (
    <BrowserRouter>
      <AppRoutes loggedIn={loggedIn} setLoggedIn={setLoggedIn} />
    </BrowserRouter>
  );
};

export default App;