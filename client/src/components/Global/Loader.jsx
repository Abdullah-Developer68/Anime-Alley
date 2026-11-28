import PropTypes from "prop-types";

const SIZE_CLASSES = {
  sm: "h-6 w-6 border-2",
  md: "h-10 w-10 border-[3px]",
  lg: "h-12 w-12 border-4",
  xl: "h-16 w-16 border-4",
};

const Loader = ({ size = "md" }) => {
  const ringClass = SIZE_CLASSES[size] || SIZE_CLASSES.md;

  return (
    <div
      role="status"
      aria-label="Loading"
      className="flex h-full w-full items-center justify-center"
    >
      <div
        className={`${ringClass} animate-spin rounded-full border-white/20 border-t-white`}
      />
      <span className="sr-only">Loading...</span>
    </div>
  );
};

Loader.propTypes = {
  size: PropTypes.oneOf(["sm", "md", "lg", "xl"]),
};

export default Loader;
