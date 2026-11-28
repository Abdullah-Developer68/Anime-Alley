import { Suspense, useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { useDispatch } from "react-redux";
import ProtectedRoute from "./components/ProtectedRoute";
import Navbar from "./components/Global/Navbar";
import Footer from "./components/Global/Footer";
import {
  AuthSkeleton,
  CartSkeleton,
  DashboardSkeleton,
  GoogleAuthSkeleton,
  HistorySkeleton,
  ProductSkeleton,
  ShopSkeleton,
  SuccessSkeleton,
} from "./components/Skeletons/RouteSkeletons";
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

// Each route gets its own keyed boundary showing a skeleton of that page. Navigation runs inside a
// transition, and React keeps an already-visible boundary's old content on screen while the next
// chunk downloads; a fresh boundary per route shows its skeleton straight away instead.
// Home passes no skeleton: it renders nothing until its chunk arrives
const page = (key, Page, Skeleton) => (
  <Suspense key={key} fallback={Skeleton ? <Skeleton /> : null}>
    <Page />
  </Suspense>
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
          <Routes>
            <Route path="/" element={page("home", Home)} />
            <Route path="/login" element={page("login", Login, AuthSkeleton)} />
            <Route path="/signup" element={page("signup", Signup, AuthSkeleton)} />
            <Route
              path="/auth/google/success"
              element={page("googleAuth", GoogleAuthSuccess, GoogleAuthSkeleton)}
            />
            <Route
              path="/cart"
              element={
                <ProtectedRoute>
                  {page("cart", Cart, CartSkeleton)}
                </ProtectedRoute>
              }
            />
            <Route path="/shop" element={page("shop", Shop, ShopSkeleton)} />
            <Route path="/shop/:id" element={page("product", ProductDes, ProductSkeleton)} />
            <Route
              path="/history"
              element={
                <ProtectedRoute>
                  {page("history", UserHistory, HistorySkeleton)}
                </ProtectedRoute>
              }
            />
            {/* Applying "*" after the link allows routes to work within that component */}
            <Route
              path="/dashboard/*"
              element={
                <ProtectedRoute>
                  {page("dashboard", Dashboard, DashboardSkeleton)}
                </ProtectedRoute>
              }
            />
            <Route path="/success" element={page("success", Success, SuccessSkeleton)} />
          </Routes>
        </main>
        <Footer />
      </div>
    </>
  );
}

export default App;
