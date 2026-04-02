import logoLight from "@/assets/enableg-logo.png";
import logoDark from "@/assets/enableg-logo-dark.png";

const LOGO_WIDTH = 662;
const LOGO_HEIGHT = 422;

export default function EnableGLogo({ className = "", size = 120, darkMode = false }) {
  return (
    <img
      src={darkMode ? logoDark : logoLight}
      alt="Enable G Growth Community"
      width={size}
      height={(size * LOGO_HEIGHT) / LOGO_WIDTH}
      className={className}
      style={{
        display: "block",
        objectFit: "contain",
      }}
    />
  );
}
