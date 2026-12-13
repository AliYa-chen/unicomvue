import { useEffect } from "react";

/** Load a third-party script as a managed DOM side effect, with removable handlers. */
export default function ExternalScript({ src, async = true, onLoad, onError }) {
  useEffect(() => {
    if (!src || typeof document === "undefined") return undefined;

    const script = document.createElement("script");
    script.src = src;
    script.async = async;
    script.addEventListener("load", onLoad);
    script.addEventListener("error", onError);
    document.head.appendChild(script);

    return () => {
      script.removeEventListener("load", onLoad);
      script.removeEventListener("error", onError);
      script.remove();
    };
  }, [async, onError, onLoad, src]);

  return null;
}
