import "./App.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUser } from "@fortawesome/free-solid-svg-icons";
import Navbar from "./components/layout/header/Navbar";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./components/home/Home";
import Signup from "./features/auth/pages/signup/Signup";
import Footer from "./components/layout/footer/Footer";
import Login from "./features/auth/pages/login/Login";
import { AuthProvider } from "./features/auth/hooks/useAuth";
import "./App.css";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import CreateListt from "./features/lists/pages/CreateListt";
import AllLists from "./features/lists/pages/AllLists";
import Dashboard from "./features/dashboard/pages/Dashboard";
import MobileNavbar from "./components/layout/mobileNav/MobileNavbar";
import Search from "./features/search/pages/Search";
import Profile from "./features/profile/pages/Profile";
import ListEditPage from "./features/lists/pages/ListEditPage";
import ForgotPassword from "./features/auth/pages/ForgotPassword";
import ResetPassword from "./features/auth/pages/ResetPassword";
import ProfileDetails from "./features/profile/pages/ProfileDetails";
import './services/interceptors'
import EmailVerify from "./features/profile/pages/EmailVerify";

function App() {
  return (
    <>
      <BrowserRouter>
        <ToastContainer />
        <AuthProvider>
          {/* for bluring effect */}
          <div className="wrapper fixed top-0 left-0 w-10/12 md:w-6/12 right-0 h-6 bg-gradient-to-b bg-slate-700 from-slate-900/60 to-transparent backdrop-blur-xl pointer-events-none z-50"></div>
          <Navbar />
          <div className="pl-5 md:hidden pr-5 py-2 fixed bottom-0 left-0 right-0 w-12/12 items-center justify-between z-50 flex bg-slate-700 border-none bg-slate-900/30 backdrop-blur-xl shadow-lg ">
            <MobileNavbar />
          </div>
          <div className="mt-24 md:mt-36">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/login" element={<Login />} />
              <Route path="/password_reset/new" element={<ForgotPassword/>} />
              <Route path="lists/new" element={<CreateListt />} />
              <Route path="/lists/:listId" element={<AllLists />} />
              <Route path="/lists/:listId/edit" element={<ListEditPage />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/search" element={<Search />} />
              <Route path="/profile" element={<ProfileDetails />} />
              <Route path="/profile/edit" element={<Profile />} />
              <Route path="/reset-password" element={<ResetPassword/>}/>
              <Route path="/verify-email" element={<EmailVerify />} />
            </Routes>
          </div>
          <Footer />
        </AuthProvider>
      </BrowserRouter>
    </>
  );
}

export default App;
