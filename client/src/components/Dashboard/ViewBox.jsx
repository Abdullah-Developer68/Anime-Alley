import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import Loader from "../Global/Loader";

// Lazy-loaded dashboard tabs so each admin view downloads only when opened
const ProductCatalog = lazy(() => import("./Dashbar/ProductCatalog/ProductCatalog"));
const Orders = lazy(() => import("./Dashbar/Orders/Orders"));
const Users = lazy(() => import("./Dashbar/Users/Users"));
const Coupons = lazy(() => import("./Dashbar/Coupons/Coupons"));

const TabFallback = (
  <div className="flex min-h-[50vh] items-center justify-center">
    <Loader size="lg" />
  </div>
);

const ViewBox = () => {
  return (
    <div className="min-w-0">
      <Suspense fallback={TabFallback}>
        <Routes>
          <Route path="/" element={<ProductCatalog />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/users" element={<Users />} />
          <Route path="/coupons" element={<Coupons />} />
        </Routes>
      </Suspense>
    </div>
  );
};

export default ViewBox;
