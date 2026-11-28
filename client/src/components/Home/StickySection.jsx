import { useEffect, useRef, useState } from "react";
import PropTypes from "prop-types";

// Sticky wrapper for the stacked home sections. A section taller than the screen sticks once its
// bottom reaches the bottom of the screen instead of its top reaching the top, so the next section
// never slides over a part of it the visitor has not seen yet
const StickySection = ({ className = "", children }) => {
  const ref = useRef(null);
  const [top, setTop] = useState(0);

  useEffect(() => {
    const element = ref.current;
    const update = () => setTop(Math.min(0, window.innerHeight - element.offsetHeight));

    update();
    const observer = new ResizeObserver(update);
    observer.observe(element);
    window.addEventListener("resize", update);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div ref={ref} className={`sticky ${className}`} style={{ top }}>
      {children}
    </div>
  );
};

StickySection.propTypes = {
  className: PropTypes.string,
  children: PropTypes.node.isRequired,
};

export default StickySection;
