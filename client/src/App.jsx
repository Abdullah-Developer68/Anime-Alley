import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute";
import Navbar from "./components/Global/Navbar";
import Footer from "./components/Global/Footer";
import Loader from "./components/Global/Loader";
import "react-toastify/dist/ReactToastify.css";
import "./App.css";

// Lazy-loaded route chunks so visitors only download the page they open
const Home = lazy(() => import("./pages/Home"));
const Shop = lazy(() => import("./pages/Shop"));
const Signup = lazy(() => import("./pages/SignUp"));
const Login = lazy(() => import("./pages/Login"));
const Cart = lazy(() => import("./pages/Cart"));
const UserHistory = lazy(() => import("./pages/UserHistory"));
const ProductDes = lazy(() => import("./pages/ProductDes"));
const Dashboard = lazy(() => import("./pages/Dashboard"));
const Success = lazy(() => import("./pages/Success"));
const GoogleAuthSuccess = lazy(() => import("./components/GoogleAuthSuccess"));

const PageFallback = (
  <div className="flex min-h-[60vh] items-center justify-center">
    <Loader size="lg" />
  </div>
);

function App() {
  return (
    <>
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
