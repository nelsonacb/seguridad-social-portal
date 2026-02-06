import { Routes, Route } from "react-router-dom";
import ForgotPasswordForm from "@/components/auth/forgot-password-form";
import LoginForm from "@/components/auth/login-form";
import RegisterForm from "@/components/auth/register-form";
import ResetPasswordForm from "@/components/auth/reset-password-form";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import AuthViewPage from "@/pages/auth/auth-view";
import ProfilePage from "@/pages/profile";
import TramiteInfo from "@/pages/tramites/tramites-info";
import TramitesViewPage from "@/pages/tramites/tramites-view";
import TramiteView from "@/pages/tramites/TramiteView";
import Home from "@/pages/Home";

export const AllRoutes = () => {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/tramite/:id" element={<TramiteView />} />
          <Route path="/tramites-view" element={<TramitesViewPage />} />
          <Route path="/tramite-info/:id" element={<TramiteInfo />} />
          <Route
            path="/auth/login"
            element={<AuthViewPage children={<LoginForm />} />}
          />
          <Route
            path="/auth/register"
            element={<AuthViewPage children={<RegisterForm />} />}
          />
          <Route
            path="/auth/forgot-password"
            element={<AuthViewPage children={<ForgotPasswordForm />} />}
          />
          <Route
            path="/auth/reset-password/:token"
            element={<AuthViewPage children={<ResetPasswordForm />} />}
          />
          <Route path="/profile" element={<ProfilePage />} />
        </Routes>
      </main>
        <Footer />
    </div>
  );
};
