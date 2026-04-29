import { Routes, Route, Navigate } from "react-router-dom";
import BlanketLayout from "../layout/blankLayout/BlankLayout";
import Login from "../pages/login/Login";
import Dashboard from "../pages/dashboard/Dashboard";
import MainLayout from "../layout/mainLayout/MainLayout";
import { Events } from "../pages/events/Events";
import { UserAnalytics } from "../pages/useAnalytics/UserAnalytics";
import Faq from "../pages/faq/Faq";
import Languages from '../pages/languages/Languages.jsx'
import { EventMediaPrintRequests } from "../pages/eventMediaPrintRequest/EventMediaPrintRequest";
import { useAccessToken } from "../redux/ApiStorage";
import UserActions from "../actions/UserActions";
import { useEffect } from "react";
import Tickets from "../pages/tickets/Tickets";
import Interests from "../pages/interests/Interests";
import PricePackage from "../pages/pricePackage/PricePackage";
import { WithdrawRequests } from "../pages/withdrawRequests/WithdrawRequests";
import { NotificationCampaigns } from "../pages/notification/NotificationCampaigns";
import Payments from "../pages/payments/Payments";
import ProtectedRoute from "../components/protectedRoute/ProtectedRoute";
import UpdateProfile from "../pages/profileUser/UpdateProfile";
import BlankLayout from "../layout/blankLayout/BlankLayout";
import NotAuthorized from "../pages/notAuthorized/NotAuthorized";
import Admins from "../pages/admins/Admins";
import Roles from "../pages/roles/Roles";
import RoleActions from "../actions/RoleActions"; // ✅ added

const AppRoutes = () => {
  const [accessToken] = useAccessToken();

  const refreshToken = async () => {
    await UserActions.refreshToken();
  };

  const checkTokenExpiration = () => {
    if (accessToken?.accessToken) {
      const currentTime = Math.floor(Date.now() / 1000);
      const tokenExp = accessToken?.exp;

      if (tokenExp - currentTime <= 60) {
        console.log("token expiration ", tokenExp);
        console.log("token expiration 2 ", tokenExp - currentTime);
        refreshToken();
      }
    }
  };

  useEffect(() => {
    const interval = setInterval(checkTokenExpiration, 14000);
    return () => clearInterval(interval);
    // eslint-disable-next-line
  }, [accessToken]);

  return (
    <Routes>
      <Route path="*" element={<Navigate to="/login" replace />} />
      <Route path="/" element={<Navigate to="/login" replace />} />

      <Route
        path="/login"
        element={
          <BlankLayout>
            <Login />
          </BlankLayout>
        }
      />

      <Route
        path="/not-authorized"
        element={
          <BlankLayout>
            <NotAuthorized />
          </BlankLayout>
        }
      />

      <Route
        path="/dashboard"
        element={
          <MainLayout>
            <Dashboard />
          </MainLayout>
        }
      />

      <Route
        path="/update-profile"
        element={
          <ProtectedRoute skipGuard={true}>
            <MainLayout>
              <UpdateProfile />
            </MainLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/events"
        element={
          <ProtectedRoute permission={RoleActions.PERMISSIONS.EVENT.LIST}>
            <MainLayout>
              <Events />
            </MainLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/event-media-print-requests"
        element={
          <ProtectedRoute
            permission={RoleActions.PERMISSIONS.EVENT_MEDIA_PRINT_REQUEST.LIST}
          >
            <MainLayout>
              <EventMediaPrintRequests />
            </MainLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/user-analytics"
        element={
          <ProtectedRoute>
            <MainLayout>
              <UserAnalytics />
            </MainLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/faq"
        element={
          <ProtectedRoute permission={RoleActions.PERMISSIONS.FAQ.LIST}>
            <MainLayout>
              <Faq />
            </MainLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/tickets"
        element={
          <ProtectedRoute permission={RoleActions.PERMISSIONS.TICKET.LIST}>
            <MainLayout>
              <Tickets />
            </MainLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/interests"
        element={
          <ProtectedRoute permission={RoleActions.PERMISSIONS.INTEREST.LIST}>
            <MainLayout>
              <Interests />
            </MainLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/price-package"
        element={
          <ProtectedRoute
            permission={RoleActions.PERMISSIONS.PRICE_PACKAGE.LIST}
          >
            <MainLayout>
              <PricePackage />
            </MainLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/withdraw-requests"
        element={
          <ProtectedRoute
            permission={RoleActions.PERMISSIONS.WITHDRAW_REQUEST.LIST}
          >
            <MainLayout>
              <WithdrawRequests />
            </MainLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/notification"
        element={
          <ProtectedRoute
            permission={RoleActions.PERMISSIONS.NOTIFICATION_CAMPAIGN.LIST}
          >
            <MainLayout>
              <NotificationCampaigns />
            </MainLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/payments"
        element={
          <ProtectedRoute permission={RoleActions.PERMISSIONS.PAYMENT.LIST}>
            <MainLayout>
              <Payments />
            </MainLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/admins"
        element={
          <ProtectedRoute permission={RoleActions.PERMISSIONS.ADMIN.LIST}>
            <MainLayout>
              <Admins />
            </MainLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/roles"
        element={
          <ProtectedRoute permission={RoleActions.PERMISSIONS.ROLE.LIST}>
            <MainLayout>
              <Roles />
            </MainLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/languages"
        element={
          <ProtectedRoute >
            <MainLayout>
              <Languages />
            </MainLayout>
          </ProtectedRoute>
        }
      />
    </Routes>
  );
};

export default AppRoutes;
