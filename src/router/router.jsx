import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import RootLayout from "../layouts/RootLayout";
import Home from "../pages/Home/Home/Home";
import AuthLayout from "../layouts/AuthLayout";
import Login from "../pages/Authentication/Login/Login";
import Register from "../pages/Authentication/Register/Register";
import Coverage from "../pages/Coverage/Coverage";
import PrivateRoute from "../routes/PrivateRoute";
import SendParcel from "../pages/SendParcel/SendParcel";
import DashboadLayout from "../layouts/DashboadLayout";
import MyParcels from "../pages/Dashboard/MyParcels/MyParcels";
import Payment from "../pages/Dashboard/Payment/Payment";
import PaymentHistory from "../pages/Dashboard/PaymentHistory/PaymentHistory";
import TrackParcel from "../pages/Dashboard/TrackParcel/TrackParcel";
import BeRider from "../pages/Home/BeRider/BeRider";
import PendingRiders from "../pages/Dashboard/PendingRiders/PendingRiders";
import ActiveRiders from "../pages/Dashboard/ActiveRiders/ActiveRiders";
import DeactiveRiders from "../pages/Dashboard/DeactiveRiders/DeactiveRiders";
import MakeAdmin from "../pages/Dashboard/MakeAdmin/MakeAdmin";
import Forbidden from "../pages/Forbidden/Forbidden";
import AdminRoute from "../routes/AdminRoute";
import AssignRider from "../pages/Dashboard/AssignRider/AssignRider";
import RiderRoute from "../routes/RiderRoute";
import PendingDeliveries from "../pages/Dashboard/PendingDeliveries/PendingDeliveries";
import CompletedDeliveries from "../pages/Dashboard/CompletedDeliveries/CompletedDeliveries";
import MyEarnings from "../pages/Dashboard/MyEarnings/MyEarnings";
import ParcelTracker from "../pages/Home/ParcelTracker/ParcelTracker";
import AboutUs from "../pages/Home/AboutUs/AboutUs";
import ApprovePayment from "../pages/Dashboard/ApprovePayment/ApprovePayment";
import RiderNotifications from "../pages/Dashboard/RiderNotification/RiderNotification";
import DashboardHome from "../pages/Dashboard/DashboardHome/DashboardHome";
import UpdateProfile from "../pages/Dashboard/UpdateProfile/UpdateProfile";
import AllParcels from "../pages/Dashboard/AllParcels/AllParcels";
import AboutRider from "../pages/AboutRider/AboutRider";
import Works from "../pages/Home/Works/Works";
import ServicesDetailed from "../pages/Home/services/ServicesDetailed";



export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      {
        index: true,
        Component: Home
      },
      {
        path: 'coverage',
        element: <Coverage></Coverage>,
        loader: () => fetch('/warehouses.json')
      },
      {
        path: 'forbidden',
        Component: Forbidden
      },
      {
        path: 'aboutUs',
        Component: AboutUs
      },
      {
        path: 'works',
        Component: Works
      },
      {
        path: '/servicesDetailed',
        Component: ServicesDetailed,
      },
      {
        path: 'aboutRider',
        element: <AboutRider></AboutRider>
      },
      {
        path: 'beRider',
        element: <PrivateRoute> <BeRider></BeRider> </PrivateRoute>
      },
       {
        path: 'trackParcel',
        Component: ParcelTracker
      },
      {
        path: 'sendParcel',
        element: <PrivateRoute> <SendParcel></SendParcel> </PrivateRoute>,
        loader: () => fetch('/warehouses.json')
      }
    ]
  },
  {
    path: '/',
    Component: AuthLayout,
    children: [
      {
        path: 'login',
        Component: Login
      },
      {
        path: 'register',
        Component: Register
      }
    ]
  },
  {
    path: '/dashboard',
    element: 
      <PrivateRoute><DashboadLayout></DashboadLayout></PrivateRoute>,
    
    children: [
      {
        index: true,
        Component: DashboardHome
      },
      {
        path: 'myParcels',
        Component: MyParcels
      },
      {
        path: 'payment/:parcelId',
        Component: Payment
      }, 
      {
        path: 'paymentHistory',
        Component: PaymentHistory
      },
      {
        path: 'updateProfile',
        Component: UpdateProfile
      },
      {
        path: 'track',
        Component: TrackParcel
      },
      //Rider only routes
      {
        path: '/dashboard/pendingDeliveries',
        element: <RiderRoute> <PendingDeliveries></PendingDeliveries> </RiderRoute>

      },
      {
        path: '/dashboard/completedDeliveries',
        element: <RiderRoute> <CompletedDeliveries></CompletedDeliveries> </RiderRoute>
      },
      {
        path: '/dashboard/riderNotification',
        element: <RiderRoute>  <RiderNotifications></RiderNotifications> </RiderRoute>
      },
      {
        path: '/dashboard/myEarnings',
        element: <RiderRoute> <MyEarnings></MyEarnings> </RiderRoute>
      },
      // Admin only Routes
       {
        path: 'allParcels',
        element: <AdminRoute> <AllParcels></AllParcels> </AdminRoute>
      },
      {
        path: 'assignRider',
        element: <AdminRoute> <AssignRider></AssignRider> </AdminRoute>
      },
      {
        path: '/dashboard/pendingRiders',
        element: <AdminRoute> <PendingRiders></PendingRiders> </AdminRoute>
      },
      {
        path: '/dashboard/activeRiders',
        element: <AdminRoute> <ActiveRiders></ActiveRiders> </AdminRoute>
      },
      {
        path: '/dashboard/inactiveRiders',
        element: <AdminRoute> <DeactiveRiders></DeactiveRiders> </AdminRoute>
      },
      {
         path: '/dashboard/approvePayment',
         element: <AdminRoute> <ApprovePayment></ApprovePayment> </AdminRoute>
      },
      {
        path: '/dashboard/makeAdmin',
        element: <AdminRoute> <MakeAdmin></MakeAdmin> </AdminRoute>
      }
    ]
  }
]);
