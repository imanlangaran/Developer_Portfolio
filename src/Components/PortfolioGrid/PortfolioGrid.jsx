import { DEFAULT_ASPECT_RATIO } from "./constants";
import BentoPortfolioGrid from "./variants/BentoPortfolioGrid";
import ContainedDeviceStageGrid from "./variants/ContainedDeviceStageGrid";
import GeometricOverlayGrid from "./variants/GeometricOverlayGrid";
import HybridCombinedGrid from "./variants/HybridCombinedGrid";
import InsetFramedGrid from "./variants/InsetFramedGrid";
import MinimalistEditorialGrid from "./variants/MinimalistEditorialGrid";

const VARIANT_COMPONENTS = {
  minimal: MinimalistEditorialGrid,
  framed: InsetFramedGrid,
  overlay: GeometricOverlayGrid,
  "device-stage": ContainedDeviceStageGrid,
  bento: BentoPortfolioGrid,
  hybrid: HybridCombinedGrid,
};

/**
 * Modular uniform aspect-ratio portfolio grid supporting all 6 layout variants.
 * Defaults to `'bento'` (Variant 05) and `'aspect-square'` (1:1).
 *
 * @param {import("./constants").PortfolioGridProps} props
 */
const PortfolioGrid = ({
  projects,
  aspectRatio = DEFAULT_ASPECT_RATIO,
  variant = "bento",
  commitDates,
  isLoadingDates = false,
  className = "",
}) => {
  const GridComponent = VARIANT_COMPONENTS[variant] ?? BentoPortfolioGrid;

  return (
    <GridComponent
      projects={projects}
      aspectRatio={aspectRatio}
      commitDates={commitDates}
      isLoadingDates={isLoadingDates}
      className={className}
    />
  );
};

export default PortfolioGrid;
