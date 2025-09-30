import { Route, Routes } from "react-router";

import About from "../Pages/About";

import MainLayouts from "../layouts/MainLayouts";
import Home from "../Pages/Home";
import Shop from "../components/Shop/Shop";
import Login from "../Pages/Login";
import PrivateRoute from "../components/PrivateRoute";
import Register from "../Pages/Register";
import Deshboard from "../Pages/Deshboard";
import ActivateAcount from "../components/Registration/ActivateAcount";
import DashboardLayout from "../layouts/DashboardLayout";
import Profile from "../Pages/Profile";
import ForgetPassword from "../Pages/ForgetPassword";
import ResetPasswordPage from "../Pages/ResetPasswordPage";
import ResendActivationModal from "../Pages/ResendActivationModal";

const Approuters = () => {
  return (
    <Routes>
      {/* <Route index element={<Home></Home>}></Route>
      <Route path="about" element={<About></About>}></Route> */}

      {/* publice Route */}
      <Route element={<MainLayouts />}>
        <Route path="/" element={<Home />}></Route>

        <Route path="about" element={<About />}></Route>
        <Route path="shop" element={<Shop />}></Route>
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />
        <Route path="activate/:uid/:token" element={<ActivateAcount />} />
        <Route path="forgotpassword" element={<ForgetPassword/>}/>
        <Route path="ResetPassword/:uid:token" element={<ResetPasswordPage/>}/>
        <Route path="resendActivation" element={<ResendActivationModal />}></Route>
      </Route>
      {/* Private Routes*/}
      <Route
      path="dashboard"
        element={
          <PrivateRoute>
            <DashboardLayout />
          </PrivateRoute>
        }
      >
        <Route index element={<Deshboard />}></Route>
        <Route path="profile" element={<Profile/>}/>
      </Route>
    </Routes>
  );
};

export default Approuters;
