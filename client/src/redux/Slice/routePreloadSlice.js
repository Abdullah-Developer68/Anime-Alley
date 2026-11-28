import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  activeRoute: null,
  loadedRoutes: [],
  queueIndex: 0,
  isPaused: false,
  isComplete: false,
};

const routePreloadSlice = createSlice({
  name: "routePreload",
  initialState,
  reducers: {
    setActiveRoute: (state, action) => {
      state.activeRoute = action.payload;
    },
    markRouteLoaded: (state, action) => {
      if (!state.loadedRoutes.includes(action.payload))
        state.loadedRoutes.push(action.payload);
    },
    setQueueIndex: (state, action) => {
      state.queueIndex = action.payload;
    },
    setPreloadPaused: (state, action) => {
      state.isPaused = action.payload;
    },
    setPreloadComplete: (state, action) => {
      state.isComplete = action.payload;
    },
  },
});

export const {
  setActiveRoute,
  markRouteLoaded,
  setQueueIndex,
  setPreloadPaused,
  setPreloadComplete,
} = routePreloadSlice.actions;

export default routePreloadSlice.reducer;
