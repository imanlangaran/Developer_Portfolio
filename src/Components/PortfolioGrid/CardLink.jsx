import { Link } from "react-router-dom";

const EXTERNAL_URL_RE = /^https?:\/\//i;

/**
 * Accessible link wrapper for portfolio cards.
 * Uses `<Link>` for internal React Router paths (preserving scroll/focus state
 * used by `ProjectDetail` and `App`) and `<a target="_blank">` for external URLs.
 *
 * @param {object} props
 * @param {string} props.href
 * @param {string} props.cardId
 * @param {string} props.ariaLabel
 * @param {string} [props.className]
 * @param {import("react").ReactNode} props.children
 */
const CardLink = ({ href, cardId, ariaLabel, className = "", children }) => {
  if (EXTERNAL_URL_RE.test(href)) {
    return (
      <a
        id={cardId}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={ariaLabel}
        className={className}
      >
        {children}
      </a>
    );
  }

  return (
    <Link
      id={cardId}
      to={href}
      state={{
        from: "/",
        section: "work",
        cardId,
      }}
      aria-label={ariaLabel}
      className={className}
    >
      {children}
    </Link>
  );
};

export default CardLink;
