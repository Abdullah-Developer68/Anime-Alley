import { createElement, lazy, useState } from "react";
import {
  markRouteLoaded,
  setActiveRoute,
  setPreloadComplete,
  setPreloadPaused,
  setQueueIndex,
} from "../redux/Slice/routePreloadSlice";

// Wraps React.lazy with deduplicated preload() and completion tracking so route chunks are never fetched twice
export const lazyWithPreload = (importer) => {
  let loadPromise = null;
  let loadedModule = null;

  const preload = () => {
    if (!loadPromise) {
      loadPromise = importer()
        .then((mod) => {
          loadedModule = mod;
          return mod;
        })
        .catch((err) => {
          loadPromise = null;
          throw err;
        });
    }
    return loadPromise;
  };

  const LazyComponent = lazy(preload);

  // React.lazy suspends for a tick even when the chunk is already in memory, which would flash the
  // route skeleton. Once preloaded, render the module directly. The choice is fixed per mount so
  // a page that started lazily is never swapped (and remounted) mid-life.
  const Component = (props) => {
    const [Impl] = useState(() => loadedModule?.default ?? LazyComponent);
    return createElement(Impl, props);
  };
  Component.preload = preload;
  Component.isLoaded = () => loadedModule !== null;
  return Component;
};

// Shared lazy route components used by App.jsx, ViewBox.jsx, and the background preloader
export const HomePage = lazyWithPreload(() =>
  Promise.all([import("../pages/Home"), import("./motionFeatures")]).then(([mod]) => mod),
);
export const ShopPage = lazyWithPreload(() => import("../pages/Shop"));
export const SignupPage = lazyWithPreload(() => import("../pages/SignUp"));
export const LoginPage = lazyWithPreload(() => import("../pages/Login"));
export const CartPage = lazyWithPreload(() => import("../pages/Cart"));
export const UserHistoryPage = lazyWithPreload(() => import("../pages/UserHistory"));
export const ProductDesPage = lazyWithPreload(() => import("../pages/ProductDes"));
export const DashboardPage = lazyWithPreload(() => import("../pages/Dashboard"));
export const SuccessPage = lazyWithPreload(() => import("../pages/Success"));
export const GoogleAuthSuccessPage = lazyWithPreload(() => import("../components/GoogleAuthSuccess"));

export const DashboardProductsTab = lazyWithPreload(() =>
  import("../components/Dashboard/Dashbar/ProductCatalog/ProductCatalog"),
);
export const DashboardOrdersTab = lazyWithPreload(() =>
  import("../components/Dashboard/Dashbar/Orders/Orders"),
);
export const DashboardUsersTab = lazyWithPreload(() =>
  import("../components/Dashboard/Dashbar/Users/Users"),
);
export const DashboardCouponsTab = lazyWithPreload(() =>
  import("../components/Dashboard/Dashbar/Coupons/Coupons"),
);

const ROUTE_LOADERS = {
  home: HomePage,
  shop: ShopPage,
  product: ProductDesPage,
  cart: CartPage,
  history: UserHistoryPage,
  login: LoginPage,
  signup: SignupPage,
  success: SuccessPage,
  googleAuth: GoogleAuthSuccessPage,
  dashboard: DashboardPage,
  dashboardProducts: DashboardProductsTab,
  dashboardOrders: DashboardOrdersTab,
  dashboardUsers: DashboardUsersTab,
  dashboardCoupons: DashboardCouponsTab,
};

const PUBLIC_PRELOAD_ORDER = [
  "shop",
  "product",
  "cart",
  "login",
  "signup",
  "history",
  "home",
  "success",
  "googleAuth",
];

const ADMIN_PRELOAD_ORDER = [
  "dashboard",
  "dashboardProducts",
  "dashboardOrders",
  "dashboardUsers",
  "dashboardCoupons",
];

export const matchRouteKeys = (pathname = "/") => {
  if (pathname === "/") return ["home"];
  if (pathname === "/shop") return ["shop"];
  if (pathname.startsWith("/shop/")) return ["product"];
  if (pathname === "/cart") return ["cart"];
  if (pathname === "/history") return ["history"];
  if (pathname === "/login") return ["login"];
  if (pathname === "/signup") return ["signup"];
  if (pathname === "/success") return ["success"];
  if (pathname === "/auth/google/success") return ["googleAuth"];
  if (pathname.startsWith("/dashboard")) {
    if (pathname.startsWith("/dashboard/orders")) return ["dashboard", "dashboardOrders"];
    if (pathname.startsWith("/dashboard/users")) return ["dashboard", "dashboardUsers"];
    if (pathname.startsWith("/dashboard/coupons")) return ["dashboard", "dashboardCoupons"];
    return ["dashboard", "dashboardProducts"];
  }
  return [];
};

const scheduleIdle = (fn, delay = 250) => {
  if (typeof window !== "undefined" && typeof window.requestIdleCallback === "function") {
    const id = window.requestIdleCallback(fn, { timeout: 1500 });
    return () => window.cancelIdleCallback(id);
  }
  const id = setTimeout(fn, delay);
  return () => clearTimeout(id);
};

// Ensures the initial page's critical images/fonts finish loading before background preloading starts
const waitForInitialLoad = (fn) => {
  if (typeof document === "undefined" || document.readyState === "complete")
    return scheduleIdle(fn);

  let cancelIdle = null;
  const onLoad = () => {
    cancelIdle = scheduleIdle(fn);
  };
  window.addEventListener("load", onLoad, { once: true });
  return () => {
    window.removeEventListener("load", onLoad);
    if (cancelIdle) cancelIdle();
  };
};

const shouldSkipBackgroundPreload = () => {
  const conn = typeof navigator !== "undefined" ? navigator.connection : null;
  if (!conn) return false;
  return Boolean(conn.saveData) || conn.effectiveType === "2g" || conn.effectiveType === "slow-2g";
};

// Stateful controller so pausing preserves queueIndex and already-loaded chunks
let queueIndex = 0;
let isPaused = false;
let isPumping = false;
let navGeneration = 0;
let cancelScheduled = null;
let currentIsAdmin = false;
let activeDispatch = null;

const getPreloadOrder = () =>
  currentIsAdmin ? [...PUBLIC_PRELOAD_ORDER, ...ADMIN_PRELOAD_ORDER] : PUBLIC_PRELOAD_ORDER;

const clearScheduled = () => {
  if (cancelScheduled) {
    cancelScheduled();
    cancelScheduled = null;
  }
};

const pumpQueue = async () => {
  if (isPaused || isPumping || !activeDispatch || shouldSkipBackgroundPreload()) return;

  const order = getPreloadOrder();
  // Advance past any routes already loaded (e.g. visited directly while paused)
  while (queueIndex < order.length && ROUTE_LOADERS[order[queueIndex]]?.isLoaded())
    queueIndex++;

  activeDispatch(setQueueIndex(queueIndex));

  if (queueIndex >= order.length) {
    activeDispatch(setPreloadComplete(true));
    return;
  }

  activeDispatch(setPreloadComplete(false));
  const key = order[queueIndex];
  const loader = ROUTE_LOADERS[key];
  if (!loader) return;

  isPumping = true;
  try {
    await loader.preload();
    activeDispatch?.(markRouteLoaded(key));
  } catch {
    // Ignore transient preload errors so the queue can still advance cleanly
  } finally {
    isPumping = false;
  }

  // Only advance the cursor if we weren't paused mid-flight, or if this chunk actually finished
  if (loader.isLoaded() && queueIndex < order.length && order[queueIndex] === key) {
    queueIndex++;
    activeDispatch?.(setQueueIndex(queueIndex));
  }

  if (!isPaused)
    cancelScheduled = scheduleIdle(() => {
      cancelScheduled = null;
      pumpQueue();
    });
};

export const handleRouteTransition = (pathname, { dispatch, isAdmin }) => {
  activeDispatch = dispatch;
  currentIsAdmin = Boolean(isAdmin);
  const targetKeys = matchRouteKeys(pathname);
  const primaryKey = targetKeys[0] || pathname;

  // Pause background queue immediately without resetting queueIndex or clearing loaded chunks
  navGeneration++;
  const thisGeneration = navGeneration;
  isPaused = true;
  clearScheduled();
  dispatch(setPreloadPaused(true));
  dispatch(setActiveRoute(primaryKey));

  // Prioritize the target route (and matching dashboard tab if applicable) right away
  const priorityLoads = targetKeys
    .map((key) => {
      const loader = ROUTE_LOADERS[key];
      if (!loader) return null;
      return loader
        .preload()
        .then(() => dispatch(markRouteLoaded(key)))
        .catch(() => {});
    })
    .filter(Boolean);

  // Resume from the exact saved queueIndex once the active route finishes loading and settles
  Promise.all(priorityLoads).finally(() => {
    if (thisGeneration !== navGeneration) return;
    cancelScheduled = waitForInitialLoad(() => {
      cancelScheduled = null;
      if (thisGeneration !== navGeneration) return;
      isPaused = false;
      dispatch(setPreloadPaused(false));
      pumpQueue();
    });
  });
};

// Used for tests or manual teardown if ever needed
export const resetPreloaderForTests = () => {
  queueIndex = 0;
  isPaused = false;
  isPumping = false;
  navGeneration = 0;
  clearScheduled();
  currentIsAdmin = false;
  activeDispatch = null;
};
