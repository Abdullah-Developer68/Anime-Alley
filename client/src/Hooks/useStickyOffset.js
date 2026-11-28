import { useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setStickyOffset } from "../redux/Slice/homeSlice";

// Measures a stacked home section and keeps its sticky offset in the store. A section taller than
// the screen sticks once its bottom reaches the bottom of the screen instead of its top reaching
// the top, so the next section never slides over a part the visitor has not seen yet
const useStickyOffset = (section) => {
  const ref = useRef(null);
  const dispatch = useDispatch();
  const offset = useSelector((state) => state.home.stickyOffsets[section]);

  useEffect(() => {
    const element = ref.current;
    const update = () =>
      dispatch(setStickyOffset({ section, offset: Math.min(0, window.innerHeight - element.offsetHeight) }));

    update();
    const observer = new ResizeObserver(update);
    observer.observe(element);
    window.addEventListener("resize", update);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", update);
    };
  }, [dispatch, section]);

  return [ref, offset];
};

export default useStickyOffset;
