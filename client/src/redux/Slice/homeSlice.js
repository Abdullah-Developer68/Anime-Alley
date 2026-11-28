import { createSlice } from "@reduxjs/toolkit";
import assets from "../../assets/asset";

const initialState = {
  // Covers shown in the comics section's parallax grid
  comics: [
    { img: assets.dragonBallComic, label: "Dragon Ball Z" },
    { img: assets.narutoComic, label: "Naruto" },
    { img: assets.pokemonComic, label: "Pokemon" },
    { img: assets.saoComic, label: "SAO" },
  ],
  // Sticky "top" (px) per stacked home section; negative when the section is taller than the screen
  stickyOffsets: {
    comics: 0,
    clothes: 0,
    actionFigures: 0,
  },
};

const homeSlice = createSlice({
  name: "home",
  initialState,
  reducers: {
    setComics: (state, action) => {
      state.comics = action.payload;
    },
    // Payload: { section, offset }, where section is a key of stickyOffsets
    setStickyOffset: (state, action) => {
      const { section, offset } = action.payload || {};
      if (section in state.stickyOffsets) state.stickyOffsets[section] = offset;
    },
  },
});

export const { setComics, setStickyOffset } = homeSlice.actions;
export default homeSlice.reducer;
