import { DEFAULT_ASPECT_RATIO } from "./constants";
import InsetFramedGrid from "./variants/InsetFramedGrid";

/**
 * Uniform aspect-ratio portfolio grid backed by Variant 02 (`InsetFramedGrid`).
 *
 * @param {import("./constants").PortfolioGridProps} props
 */
const PortfolioGrid = ({
  projects,
  aspectRatio = DEFAULT_ASPECT_RATIO,
  commitDates,
  isLoadingDates = false,
  animateState,
  className = "",
}) => (
  <InsetFramedGrid
    projects={projects}
    aspectRatio={aspectRatio}
    commitDates={commitDates}
    isLoadingDates={isLoadingDates}
    animateState={animateState}
    className={className}
  />
);

export default PortfolioGrid;
