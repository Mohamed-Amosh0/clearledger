"use client";

import { useEffect, useMemo, useRef } from "react";

export interface AdsterraIframeBannerProps {
  adKey: string;
  width: number;
  height: number;
  scriptSrc: string;
}

export function AdsterraIframeBanner({
  adKey,
  width,
  height,
  scriptSrc,
}: AdsterraIframeBannerProps) {
  const srcDoc = useMemo(
    () => `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <style>
      html, body {
        margin: 0;
        padding: 0;
        overflow: hidden;
        background: transparent;
        width: ${width}px;
        height: ${height}px;
      }
    </style>
  </head>
  <body>
    <script>
      atOptions = {
        'key' : '${adKey}',
        'format' : 'iframe',
        'height' : ${height},
        'width' : ${width},
        'params' : {}
      };
    </script>
    <script data-cfasync="false" src="${scriptSrc}"></script>
  </body>
</html>`,
    [adKey, width, height, scriptSrc]
  );

  return (
    <div
      className="flex max-w-full flex-col items-center overflow-hidden"
      style={{ minHeight: height + 18 }}
    >
      <span className="mb-1 select-none text-[10px] font-medium uppercase tracking-wider text-[#6B7280]">
        Advertisement
      </span>
      <div
        className="flex max-w-full items-center justify-center overflow-hidden"
        style={{ width, height, minHeight: height }}
      >
        <iframe
          title={`Advertisement ${width}x${height}`}
          srcDoc={srcDoc}
          width={width}
          height={height}
          scrolling="no"
          frameBorder={0}
          sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox allow-top-navigation-by-user-activation"
          style={{
            border: 0,
            width: `${width}px`,
            height: `${height}px`,
            display: "block",
            overflow: "hidden",
            background: "transparent",
          }}
        />
      </div>
    </div>
  );
}

const NATIVE_SCRIPT_SRC =
  "https://bauval.org/21/6b2dd78beb912e0e70bbf38fc1e91975";
const NATIVE_CONTAINER_ID = "container-6b2dd78beb912e0e70bbf38fc1e91975";

export function AdsterraNativeBanner() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const container = containerRef.current;
    if (!wrapper || !container) return;

    const script = document.createElement("script");
    script.async = true;
    script.setAttribute("fetchpriority", "high");
    script.setAttribute("data-cfasync", "false");
    script.src = NATIVE_SCRIPT_SRC;

    wrapper.insertBefore(script, container);

    return () => {
      if (script.parentNode) {
        script.parentNode.removeChild(script);
      }
      if (container) {
        container.innerHTML = "";
      }
    };
  }, []);

  return (
    <div className="min-h-[120px] w-full max-w-4xl mx-auto overflow-hidden rounded-md border border-[#E5E7EB]/80 bg-[#FFFFFF]/60 px-3 py-2.5">
      <p className="mb-1.5 text-center select-none text-[10px] font-medium uppercase tracking-wider text-[#6B7280]">
        Advertisement
      </p>
      <div ref={wrapperRef} className="w-full overflow-hidden">
        <div id={NATIVE_CONTAINER_ID} ref={containerRef} />
      </div>
    </div>
  );
}
