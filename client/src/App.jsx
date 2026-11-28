import { Suspense, useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { useDispatch } from "react-redux";
import ProtectedRoute from "./components/ProtectedRoute";
import Navbar from "./components/Global/Navbar";
import Footer from "./components/Global/Footer";
import Loader from "./components/Global/Loader";
import useAuth from "./Hooks/UseAuth";
import {
  CartPage as Cart,
  DashboardPage as Dashboard,
  GoogleAuthSuccessPage as GoogleAuthSuccess,
  HomePage as Home,
  LoginPage as Login,
  ProductDesPage as ProductDes,
  ShopPage as Shop,
  SignupPage as Signup,
  SuccessPage as Success,
  UserHistoryPage as UserHistory,
  handleRouteTransition,
} from "./utils/routePreloader";
import "react-toastify/dist/ReactToastify.css";
import "./App.css";

const PageFallback = (
  <div className="flex min-h-[60vh] items-center justify-center">
    <Loader size="lg" />
  </div>
);

// Tracks route shifts without subscribing App to preload progress, avoiding extra re-renders
const RoutePreloader = () => {
  const { pathname } = useLocation();
  const { user } = useAuth();
  const dispatch = useDispatch();
  const isAdmin = user?.role === "admin" || user?.role === "superAdmin";

  useEffect(() => {
    handleRouteTransition(pathname, { dispatch, isAdmin });
  }, [pathname, dispatch, isAdmin]);

  return null;
};

function App() {
  return (
    <>
      <RoutePreloader />
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow">
          <Suspense fallback={PageFallback}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route
                path="/auth/google/success"
                element={<GoogleAuthSuccess />}
              />
              <Route
                path="/cart"
                element={
                  <ProtectedRoute>
                    <Cart />
                  </ProtectedRoute>
                }
              />
              <Route path="/shop" element={<Shop />} />
              <Route path="/shop/:id" element={<ProductDes />} />
              <Route
                path="/history"
                element={
                  <ProtectedRoute>
                    <UserHistory />
                  </ProtectedRoute>
                }
              />
              {/* Applying "*" after the link allows routes to work within that component */}
              <Route
                path="/dashboard/*"
                element={
                  <ProtectedRoute>
                    <Dashboard />
                  </ProtectedRoute>
                }
              />
              <Route path="/success" element={<Success />} />
            </Routes>
          </Suspense>
        </main>
        <Footer />
      </div>
    </>
  );
}

export default App;
