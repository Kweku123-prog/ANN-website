import type { RouteObject } from "react-router-dom";
import AdminLayout from "../components/admin/AdminLayout";
import RequireAdmin from "../components/admin/RequireAdmin";
import RequireCustomer from "../components/auth/RequireCustomer";
import NotFound from "../pages/NotFound";
import AdminDashboard from "../pages/admin/dashboard/page";
import AdminEventDetail from "../pages/admin/event-detail/page";
import AdminEvents from "../pages/admin/events/page";
import AdminInviteAccept from "../pages/admin/invite/page";
import AdminPrintOrder from "../pages/admin/print-order/page";
import AdminTeam from "../pages/admin/team/page";
import AdminUsers from "../pages/admin/users/page";
import AdminLogin from "../pages/admin/login/page";
import AdminOrders from "../pages/admin/orders/page";
import AdminScanner from "../pages/admin/scanner/page";
import Checkout from "../pages/checkout/page";
import EventDetail from "../pages/event-detail/page";
import Events from "../pages/events/page";
import Home from "../pages/home/page";
import CustomerLogin from "../pages/login/page";
import OrderConfirmation from "../pages/order-confirmation/page";
import TicketLookup from "../pages/ticket-lookup/page";

const routes: RouteObject[] = [
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/events",
    element: <Events />,
  },
  {
    path: "/event/:id",
    element: <EventDetail />,
  },
  {
    path: "/login",
    element: <CustomerLogin />,
  },
  {
    path: "/checkout/:id",
    element: (
      <RequireCustomer>
        <Checkout />
      </RequireCustomer>
    ),
  },
  {
    path: "/tickets",
    element: (
      <RequireCustomer>
        <TicketLookup />
      </RequireCustomer>
    ),
  },
  {
    path: "/orders/confirmation/:reference",
    element: (
      <RequireCustomer>
        <OrderConfirmation />
      </RequireCustomer>
    ),
  },
  {
    path: "/admin/login",
    element: <AdminLogin />,
  },
  {
    path: "/admin/invite/:token",
    element: <AdminInviteAccept />,
  },
  {
    path: "/admin/orders/:reference/print",
    element: (
      <RequireAdmin>
        <AdminPrintOrder />
      </RequireAdmin>
    ),
  },
  {
    path: "/admin",
    element: (
      <RequireAdmin>
        <AdminLayout />
      </RequireAdmin>
    ),
    children: [
      {
        index: true,
        element: <AdminDashboard />,
      },
      {
        path: "events",
        element: <AdminEvents />,
      },
      {
        path: "events/:id",
        element: <AdminEventDetail />,
      },
      {
        path: "orders",
        element: <AdminOrders />,
      },
      {
        path: "scanner",
        element: <AdminScanner />,
      },
      {
        path: "users",
        element: <AdminUsers />,
      },
      {
        path: "team",
        element: <AdminTeam />,
      },
    ],
  },
  {
    path: "*",
    element: <NotFound />,
  },
];

export default routes;
