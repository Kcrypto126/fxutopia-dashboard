"use client";

import React, { useEffect, useRef, memo } from "react";

declare global {
  interface Window {
    TradingView: any;
  }
}

function TradingViewWidget() {
  const containerRef = useRef<HTMLDivElement>(null);
  const widgetRef = useRef<any>(null);

  useEffect(() => {
    const initWidget = () => {
      if (
        typeof window !== "undefined" &&
        window.TradingView &&
        containerRef.current
      ) {
        // Clean up existing widget
        if (widgetRef.current && widgetRef.current.remove) {
          widgetRef.current.remove();
        }

        // Clear container
        containerRef.current.innerHTML = "";

        try {
          widgetRef.current = new window.TradingView.widget({
            autosize: true,
            symbol: "BITSTAMP:BTCUSD",
            interval: "1D",
            timezone: "Etc/UTC",
            theme: "dark",
            style: "1",
            locale: "en",
            toolbar_bg: "#f1f3f6",
            enable_publishing: false,
            allow_symbol_change: true,
            container_id: containerRef.current.id,
            hide_side_toolbar: false,
            hide_top_toolbar: false,
          });
        } catch (error) {
          console.error("Failed to initialize TradingView widget:", error);
        }
      }
    };

    const loadTradingViewScript = () => {
      if (window.TradingView) {
        initWidget();
        return;
      }

      const script = document.createElement("script");
      script.id = "tradingview-widget-loading-script";
      script.src = "https://s3.tradingview.com/tv.js";
      script.type = "text/javascript";
      script.async = true;

      script.onload = () => {
        initWidget();
      };

      script.onerror = () => {
        console.error("Failed to load TradingView script");
      };

      document.head.appendChild(script);
    };

    // Small delay to ensure container is mounted
    const timer = setTimeout(loadTradingViewScript, 100);

    return () => {
      clearTimeout(timer);
      if (widgetRef.current && widgetRef.current.remove) {
        widgetRef.current.remove();
      }
    };
  }, []);

  return (
    <div style={{ width: "100%", height: "400px" }}>
      <div
        id="tradingview_widget"
        ref={containerRef}
        style={{ width: "100%", height: "100%" }}
      />
    </div>
  );
}

export default memo(TradingViewWidget);
