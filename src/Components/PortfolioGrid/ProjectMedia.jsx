import { useTheme } from "../../context/ThemeContext";
import PlaceHolder from "../PlaceHolder";
import { resolveAspectRatioClass } from "./constants";

/**
 * Enforces the Mandatory Media Invariant for object-cover card variants (01, 02, 03, 05):
 * Wrapper defines explicit Tailwind aspect ratio (`aspect-square` | `aspect-[4/3]` | `aspect-[16/10]`),
 * `w-full`, and `overflow-hidden`.
 * Image fills completely via `w-full h-full object-cover object-center`.
 * Falls back to the portfolio `<PlaceHolder />` when no image URL is configured.
 *
 * @param {object} props
 * @param {import("./constants").AspectRatioOption} [props.aspectRatio]
 * @param {string} props.imageUrl
 * @param {string} props.imageAlt
 * @param {string} [props.wrapperClassName]
 * @param {string} [props.imageClassName]
 * @param {import("react").ReactNode} [props.children] - Optional overlays inside the media frame.
 */
export const ProjectMediaFrame = ({
  aspectRatio,
  imageUrl,
  imageAlt,
  wrapperClassName = "",
  imageClassName = "",
  children,
}) => {
  const { isDarkMode } = useTheme();
  const aspectClass = resolveAspectRatioClass(aspectRatio);

  return (
    <div className={`${aspectClass} w-full overflow-hidden ${wrapperClassName}`}>
      {imageUrl ? (
        <img
          src={imageUrl}
          alt={imageAlt}
          loading="lazy"
          className={`w-full h-full object-cover object-center ${imageClassName}`}
        />
      ) : (
        <PlaceHolder isDarkMode={isDarkMode} />
      )}
      {children}
    </div>
  );
};

/**
 * Uncropped mockup stage for Variant 04 (`ContainedDeviceStageGrid`) and Variant 06
 * (`HybridCombinedGrid` `'contained-stage'` mode).
 * Uses generous padding and `object-contain` so tall mobile screens (9:19.5)
 * and wide desktop screenshots (16:9) sit inside a uniform aspect-ratio stage.
 *
 * @param {object} props
 * @param {import("./constants").AspectRatioOption} [props.aspectRatio]
 * @param {string} props.imageUrl
 * @param {string} props.imageAlt
 * @param {string} [props.wrapperClassName]
 * @param {string} [props.imageRoundedClassName]
 */
export const DeviceStageMediaFrame = ({
  aspectRatio,
  imageUrl,
  imageAlt,
  wrapperClassName = "rounded-3xl p-6 sm:p-8",
  imageRoundedClassName = "rounded-2xl",
}) => {
  const { isDarkMode } = useTheme();
  const aspectClass = resolveAspectRatioClass(aspectRatio);

  return (
    <div
      className={`${aspectClass} w-full bg-muted/60 border border-border flex items-center justify-center overflow-hidden ${wrapperClassName}`}
    >
      {imageUrl ? (
        <img
          src={imageUrl}
          alt={imageAlt}
          loading="lazy"
          className={`max-h-full max-w-full w-auto h-auto object-contain shadow-2xl transition-transform duration-500 group-hover:scale-105 ${imageRoundedClassName}`}
        />
      ) : (
        <div
          className={`w-full h-full shadow-2xl overflow-hidden transition-transform duration-500 group-hover:scale-105 ${imageRoundedClassName}`}
        >
          <PlaceHolder isDarkMode={isDarkMode} />
        </div>
      )}
    </div>
  );
};
