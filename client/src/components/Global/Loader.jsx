import PropTypes from "prop-types";

const SIZE_CLASSES = {
  xs: "h-4 w-4 border-2",
  sm: "h-6 w-6 border-2",
  md: "h-10 w-10 border-[3px]",
  lg: "h-12 w-12 border-4",
  xl: "h-16 w-16 border-4",
};

const Loader = ({ size = "md", inline = false }) => {
  const ringClass = SIZE_CLASSES[size] || SIZE_CLASSES.md;
  const Wrapper = inline ? "span" : "div";
  const wrapperClass = inline
    ? "inline-flex shrink-0 items-center justify-center"
    : "flex h-full w-full items-center justify-center";

  return (
    <Wrapper role="status" aria-label="Loading" className={wrapperClass}>
      <span
        className={`${ringClass} block animate-spin rounded-full border-white/25 border-t-white`}
      />
      <span className="sr-only">Loading...</span>
    </Wrapper>
  );
};

Loader.propTypes = {
  size: PropTypes.oneOf(["xs", "sm", "md", "lg", "xl"]),
  inline: PropTypes.bool,
};

export default Loader;
