import { Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import { DashboardTabSkeleton } from "../Skeletons/RouteSkeletons";
import {
  DashboardCouponsTab as Coupons,
  DashboardOrdersTab as Orders,
  DashboardProductsTab as ProductCatalog,
  DashboardUsersTab as Users,
} from "../../utils/routePreloader";

// Keyed per tab for the same reason as the page boundaries in App.jsx: a fresh boundary shows the
// tab skeleton at once instead of the transition holding the previous tab on screen
const tab = (key, Tab) => (
  <Suspense key={key} fallback={<DashboardTabSkeleton />}>
    <Tab />
  </Suspense>
);

const ViewBox = () => {
  return (
    <div className="min-w-0">
      <Routes>
        <Route path="/" element={tab("products", ProductCatalog)} />
        <Route path="/orders" element={tab("orders", Orders)} />
        <Route path="/users" element={tab("users", Users)} />
        <Route path="/coupons" element={tab("coupons", Coupons)} />
      </Routes>
    </div>
  );
};

export default ViewBox;
