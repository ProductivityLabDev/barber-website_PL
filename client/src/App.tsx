import { Switch, Route } from "wouter";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./lib/queryClient";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "@/context/AuthContext";
import { ThemeProvider } from "@/context/ThemeProvider";
import { ProtectedRoute } from "@/layouts/PortalLayout";

import Home from "@/pages/public/Home";
import About from "@/pages/public/About";
import Services from "@/pages/public/Services";
import ServiceDetail from "@/pages/public/ServiceDetail";
import Barbers from "@/pages/public/Barbers";
import BarberDetail from "@/pages/public/BarberDetail";
import Memberships from "@/pages/public/Memberships";
import Pricing from "@/pages/public/Pricing";
import Gallery from "@/pages/public/Gallery";
import Blog from "@/pages/public/Blog";
import BlogDetail from "@/pages/public/BlogDetail";
import FAQ from "@/pages/public/FAQ";
import Contact from "@/pages/public/Contact";
import Careers from "@/pages/public/Careers";
import Privacy from "@/pages/public/Privacy";
import Terms from "@/pages/public/Terms";
import NotFound from "@/pages/public/NotFound";

import Login from "@/pages/auth/Login";
import Register from "@/pages/auth/Register";
import ForgotPassword from "@/pages/auth/ForgotPassword";
import ResetPassword from "@/pages/auth/ResetPassword";
import VerifyEmail from "@/pages/auth/VerifyEmail";
import VerifyPhone from "@/pages/auth/VerifyPhone";
import OTP from "@/pages/auth/OTP";
import TwoFactor from "@/pages/auth/TwoFactor";

import BookingWizard from "@/pages/booking/BookingWizard";

import CustomerDashboard from "@/pages/customer/Dashboard";
import CustomerAppointments from "@/pages/customer/Appointments";
import CustomerQueue from "@/pages/customer/Queue";
import CustomerMembership from "@/pages/customer/Membership";
import CustomerLoyalty from "@/pages/customer/Loyalty";
import CustomerWallet from "@/pages/customer/Wallet";
import CustomerNotifications from "@/pages/customer/Notifications";
import CustomerProfile from "@/pages/customer/Profile";
import CustomerSettings from "@/pages/customer/Settings";
import CustomerBilling from "@/pages/customer/Billing";
import CustomerSupport from "@/pages/customer/Support";

import BarberDashboard from "@/pages/barber/Dashboard";
import BarberSchedule from "@/pages/barber/Schedule";
import BarberCalendar from "@/pages/barber/Calendar";
import BarberCustomers from "@/pages/barber/Customers";
import BarberAvailability from "@/pages/barber/Availability";
import BarberEarnings from "@/pages/barber/Earnings";
import BarberReviews from "@/pages/barber/Reviews";
import BarberPerformance from "@/pages/barber/Performance";
import BarberProfile from "@/pages/barber/Profile";
import BarberSettings from "@/pages/barber/Settings";
import BarberNotifications from "@/pages/barber/Notifications";

import ReceptionDashboard from "@/pages/reception/Dashboard";
import ReceptionQueue from "@/pages/reception/Queue";
import ReceptionWalkIns from "@/pages/reception/WalkIns";
import ReceptionAppointments from "@/pages/reception/Appointments";
import ReceptionCheckIn from "@/pages/reception/CheckIn";
import ReceptionPOS from "@/pages/reception/POS";
import ReceptionPayments from "@/pages/reception/Payments";
import ReceptionMembershipSales from "@/pages/reception/MembershipSales";
import ReceptionReports from "@/pages/reception/Reports";
import ReceptionNotifications from "@/pages/reception/Notifications";

import AdminDashboard from "@/pages/admin/Dashboard";
import AdminAnalytics from "@/pages/admin/Analytics";
import AdminCustomers from "@/pages/admin/Customers";
import AdminBarbers from "@/pages/admin/Barbers";
import AdminStaff from "@/pages/admin/Staff";
import AdminAppointments from "@/pages/admin/Appointments";
import AdminQueue from "@/pages/admin/Queue";
import AdminMemberships from "@/pages/admin/Memberships";
import AdminLoyalty from "@/pages/admin/Loyalty";
import AdminInventory from "@/pages/admin/Inventory";
import AdminProducts from "@/pages/admin/Products";
import AdminBranches from "@/pages/admin/Branches";
import AdminMarketing from "@/pages/admin/Marketing";
import AdminReports from "@/pages/admin/Reports";
import AdminFinance from "@/pages/admin/Finance";
import AdminNotifications from "@/pages/admin/Notifications";
import AdminRoles from "@/pages/admin/Roles";
import AdminSettings from "@/pages/admin/Settings";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/about" component={About} />
      <Route path="/services" component={Services} />
      <Route path="/services/:id" component={ServiceDetail} />
      <Route path="/barbers" component={Barbers} />
      <Route path="/barbers/:id" component={BarberDetail} />
      <Route path="/memberships" component={Memberships} />
      <Route path="/pricing" component={Pricing} />
      <Route path="/gallery" component={Gallery} />
      <Route path="/blog" component={Blog} />
      <Route path="/blog/:slug" component={BlogDetail} />
      <Route path="/faq" component={FAQ} />
      <Route path="/contact" component={Contact} />
      <Route path="/careers" component={Careers} />
      <Route path="/privacy" component={Privacy} />
      <Route path="/terms" component={Terms} />
      <Route path="/book" component={BookingWizard} />

      <Route path="/auth/login" component={Login} />
      <Route path="/auth/register" component={Register} />
      <Route path="/auth/forgot-password" component={ForgotPassword} />
      <Route path="/auth/reset-password" component={ResetPassword} />
      <Route path="/auth/verify-email" component={VerifyEmail} />
      <Route path="/auth/verify-phone" component={VerifyPhone} />
      <Route path="/auth/otp" component={OTP} />
      <Route path="/auth/2fa" component={TwoFactor} />

      <Route path="/app">{() => <ProtectedRoute role="customer"><CustomerDashboard /></ProtectedRoute>}</Route>
      <Route path="/app/appointments">{() => <ProtectedRoute role="customer"><CustomerAppointments /></ProtectedRoute>}</Route>
      <Route path="/app/queue">{() => <ProtectedRoute role="customer"><CustomerQueue /></ProtectedRoute>}</Route>
      <Route path="/app/membership">{() => <ProtectedRoute role="customer"><CustomerMembership /></ProtectedRoute>}</Route>
      <Route path="/app/loyalty">{() => <ProtectedRoute role="customer"><CustomerLoyalty /></ProtectedRoute>}</Route>
      <Route path="/app/wallet">{() => <ProtectedRoute role="customer"><CustomerWallet /></ProtectedRoute>}</Route>
      <Route path="/app/notifications">{() => <ProtectedRoute role="customer"><CustomerNotifications /></ProtectedRoute>}</Route>
      <Route path="/app/profile">{() => <ProtectedRoute role="customer"><CustomerProfile /></ProtectedRoute>}</Route>
      <Route path="/app/settings">{() => <ProtectedRoute role="customer"><CustomerSettings /></ProtectedRoute>}</Route>
      <Route path="/app/billing">{() => <ProtectedRoute role="customer"><CustomerBilling /></ProtectedRoute>}</Route>
      <Route path="/app/support">{() => <ProtectedRoute role="customer"><CustomerSupport /></ProtectedRoute>}</Route>

      <Route path="/barber">{() => <ProtectedRoute role="barber"><BarberDashboard /></ProtectedRoute>}</Route>
      <Route path="/barber/schedule">{() => <ProtectedRoute role="barber"><BarberSchedule /></ProtectedRoute>}</Route>
      <Route path="/barber/calendar">{() => <ProtectedRoute role="barber"><BarberCalendar /></ProtectedRoute>}</Route>
      <Route path="/barber/customers">{() => <ProtectedRoute role="barber"><BarberCustomers /></ProtectedRoute>}</Route>
      <Route path="/barber/availability">{() => <ProtectedRoute role="barber"><BarberAvailability /></ProtectedRoute>}</Route>
      <Route path="/barber/earnings">{() => <ProtectedRoute role="barber"><BarberEarnings /></ProtectedRoute>}</Route>
      <Route path="/barber/reviews">{() => <ProtectedRoute role="barber"><BarberReviews /></ProtectedRoute>}</Route>
      <Route path="/barber/performance">{() => <ProtectedRoute role="barber"><BarberPerformance /></ProtectedRoute>}</Route>
      <Route path="/barber/profile">{() => <ProtectedRoute role="barber"><BarberProfile /></ProtectedRoute>}</Route>
      <Route path="/barber/settings">{() => <ProtectedRoute role="barber"><BarberSettings /></ProtectedRoute>}</Route>
      <Route path="/barber/notifications">{() => <ProtectedRoute role="barber"><BarberNotifications /></ProtectedRoute>}</Route>

      <Route path="/reception">{() => <ProtectedRoute role="receptionist"><ReceptionDashboard /></ProtectedRoute>}</Route>
      <Route path="/reception/queue">{() => <ProtectedRoute role="receptionist"><ReceptionQueue /></ProtectedRoute>}</Route>
      <Route path="/reception/walk-ins">{() => <ProtectedRoute role="receptionist"><ReceptionWalkIns /></ProtectedRoute>}</Route>
      <Route path="/reception/appointments">{() => <ProtectedRoute role="receptionist"><ReceptionAppointments /></ProtectedRoute>}</Route>
      <Route path="/reception/check-in">{() => <ProtectedRoute role="receptionist"><ReceptionCheckIn /></ProtectedRoute>}</Route>
      <Route path="/reception/pos">{() => <ProtectedRoute role="receptionist"><ReceptionPOS /></ProtectedRoute>}</Route>
      <Route path="/reception/payments">{() => <ProtectedRoute role="receptionist"><ReceptionPayments /></ProtectedRoute>}</Route>
      <Route path="/reception/memberships">{() => <ProtectedRoute role="receptionist"><ReceptionMembershipSales /></ProtectedRoute>}</Route>
      <Route path="/reception/reports">{() => <ProtectedRoute role="receptionist"><ReceptionReports /></ProtectedRoute>}</Route>
      <Route path="/reception/notifications">{() => <ProtectedRoute role="receptionist"><ReceptionNotifications /></ProtectedRoute>}</Route>

      <Route path="/admin">{() => <ProtectedRoute role="admin"><AdminDashboard /></ProtectedRoute>}</Route>
      <Route path="/admin/analytics">{() => <ProtectedRoute role="admin"><AdminAnalytics /></ProtectedRoute>}</Route>
      <Route path="/admin/customers">{() => <ProtectedRoute role="admin"><AdminCustomers /></ProtectedRoute>}</Route>
      <Route path="/admin/barbers">{() => <ProtectedRoute role="admin"><AdminBarbers /></ProtectedRoute>}</Route>
      <Route path="/admin/staff">{() => <ProtectedRoute role="admin"><AdminStaff /></ProtectedRoute>}</Route>
      <Route path="/admin/appointments">{() => <ProtectedRoute role="admin"><AdminAppointments /></ProtectedRoute>}</Route>
      <Route path="/admin/queue">{() => <ProtectedRoute role="admin"><AdminQueue /></ProtectedRoute>}</Route>
      <Route path="/admin/memberships">{() => <ProtectedRoute role="admin"><AdminMemberships /></ProtectedRoute>}</Route>
      <Route path="/admin/loyalty">{() => <ProtectedRoute role="admin"><AdminLoyalty /></ProtectedRoute>}</Route>
      <Route path="/admin/inventory">{() => <ProtectedRoute role="admin"><AdminInventory /></ProtectedRoute>}</Route>
      <Route path="/admin/products">{() => <ProtectedRoute role="admin"><AdminProducts /></ProtectedRoute>}</Route>
      <Route path="/admin/branches">{() => <ProtectedRoute role="admin"><AdminBranches /></ProtectedRoute>}</Route>
      <Route path="/admin/marketing">{() => <ProtectedRoute role="admin"><AdminMarketing /></ProtectedRoute>}</Route>
      <Route path="/admin/reports">{() => <ProtectedRoute role="admin"><AdminReports /></ProtectedRoute>}</Route>
      <Route path="/admin/finance">{() => <ProtectedRoute role="admin"><AdminFinance /></ProtectedRoute>}</Route>
      <Route path="/admin/notifications">{() => <ProtectedRoute role="admin"><AdminNotifications /></ProtectedRoute>}</Route>
      <Route path="/admin/roles">{() => <ProtectedRoute role="admin"><AdminRoles /></ProtectedRoute>}</Route>
      <Route path="/admin/settings">{() => <ProtectedRoute role="admin"><AdminSettings /></ProtectedRoute>}</Route>

      <Route component={NotFound} />
    </Switch>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <AuthProvider>
          <TooltipProvider>
            <Router />
            <Toaster />
          </TooltipProvider>
        </AuthProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}
