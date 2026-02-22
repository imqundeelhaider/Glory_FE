import Emails from "../../Components/Emails";
import Faqs from "../../Components/Faqs";
import Meet from "../../Components/Meet";
import Memberships from "../../Components/Memberships";
import Messages from "../../Components/Messages";
import Payments from "../../Components/Payments";
import Promotions from "../../Components/Promotions";
import CreatePost from "../../Components/SlowFlipDeals/Add";
import CRM from "../../Components/CRM";
import Transactions from "../../Components/Transactions";
import Users from "../../Components/Users";
import Websites from "../../Components/Websites";
import Dashboard from "../../Layout/Dashboard";
import Logout from "../../Auth/Logout";
import Login from "../../Auth/Login";
import Register from "../../Auth/Register";
import ForgotPassword from "../../Auth/ForgotPassword";
import Otp from "../../Auth/Otp";
import ResetPassword from "../../Auth/ResetPassword";
import ResetSuccess from "../../Auth/resetSuccess";
import ForgetOtp from "../../Auth/ForgetOtp";
import RegisterSuccess from "../../Auth/registerSuccess";
import Plans from "../../Auth/Plans";
import PaymentDetails from "../../Auth/PaymentDetails";
import Socials from "../../Components/Socials";
import Profile from "../../Components/Profile";


export const routes = [
  {
    path: "/dashboard",
    element: <Dashboard />,
  },
  {
    path: "/crm",
    element: <CRM />,
  },
  {
    path: "/payments",
    element: <Payments />,
  },
  {
    path: "/profile",
    element: <Profile />,
  },
  {
    path: "/socials",
    element: <Socials />,
  },
  {
    path: "/createpost",
    element: <CreatePost />,
  },
  {
    path: "/messages",
    element: <Messages />,
  },
  {
    path: "/emails",
    element: <Emails />,
  },
  {
    path: "/users",
    element: <Users />,
  },
  {
    path: "/memberships",
    element: <Memberships />,
  },
  {
    path: "/dashboard",
    element: <Dashboard />,
  },
  {
    path: "/promotions",
    element: <Promotions />,
  },
  {
    path: "/meet",
    element: <Meet />,
  },
  {
    path: "/transactions",
    element: <Transactions />,
  },
  {
    path: "/websites",
    element: <Websites />,
  },
  {
    path: "/faqs",
    element: <Faqs />,
  },

  
];

export const authRoutes = [
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/register",
    element: <Register />,
  },
  {
    path: "/forgetOtp",
    element: <ForgetOtp />,
  },
  {
    path: "/logout",
    element: <Logout />,
  },
  {
    path: "/forgotpassword",
    element: <ForgotPassword />,
  },
  {
    path: "/otp",
    element: <Otp />,
  },
  {
    path: "/resetPassword",
    element: <ResetPassword />,
  },
  {
    path: "/resetSuccess",
    element: <ResetSuccess/>,
  },
  {
    path: "/accountVerified",
    element: <RegisterSuccess/>,
  },
  {
    path: "/plans",
    element: <Plans />,
  },
  {
    path: "/paymentDetails",
    element: <PaymentDetails />,
  },
];
