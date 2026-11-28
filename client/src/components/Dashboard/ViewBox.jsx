import { Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import Loader from "../Global/Loader";
import {
  DashboardCouponsTab as Coupons,
  DashboardOrdersTab as Orders,
  DashboardProductsTab as ProductCatalog,
  DashboardUsersTab as Users,
} from "../../utils/routePreloader";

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
