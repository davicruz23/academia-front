import React from "react";
import LoginPageComponent from "../components/Login/LoginPage";

interface LoginPageProps {
  onLogin: () => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
  return <LoginPageComponent onLogin={onLogin} />;
};

export default LoginPage;
