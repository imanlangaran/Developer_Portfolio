import { useTheme } from "../../context/ThemeContext";
import PlaceHolder from "../PlaceHolder";
import { resolveAspectRatioClass } from "./constants";

/**
 * Enforces uniform aspect-ratio framing (`aspect-square` | `aspect-[4/3]` | `aspect-[16/10]`)
 * with `w-full`, `overflow-hidden`, and `object-cover object-center`, falling back
 * to `<PlaceHolder />` when no image URL is configured.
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
