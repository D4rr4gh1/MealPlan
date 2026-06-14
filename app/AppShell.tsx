"use client";

import { useState } from "react";
import MealPlan from "./MealPlan";
import ShoppingList from "./shopping-list";

const TABS = [
  { key: "plan", label: "Meal Plan", icon: "🍽️" },
  { key: "shop", label: "Shopping", icon: "🛒" },
];

export default function AppShell() {
  const [tab, setTab] = useState("plan");

  return (
    <div style={{ fontFamily: "Inter, system-ui, sans-serif", background: "#fafaf8", minHeight: "100vh" }}>
      {/* Active screen (extra bottom padding so content clears the fixed nav) */}
      <div style={{ paddingBottom: "calc(64px + env(safe-area-inset-bottom))" }}>
        {tab === "plan" ? <MealPlan /> : <ShoppingList />}
      </div>

      {/* Bottom navigation */}
      <nav
        style={{
          position: "fixed",
          bottom: 0,
          left: 0,
          right: 0,
          display: "flex",
          background: "#1a2e1a",
          borderTop: "1px solid rgba(255,255,255,0.08)",
          boxShadow: "0 -2px 14px rgba(0,0,0,0.18)",
          paddingBottom: "env(safe-area-inset-bottom)",
          zIndex: 50,
        }}
      >
        {TABS.map(function (t) {
          const active = tab === t.key;
          return (
            <button
              key={t.key}
              onClick={function () { setTab(t.key); }}
              aria-current={active ? "page" : undefined}
              style={{
                flex: 1,
                height: 60,
                border: "none",
                background: "transparent",
                cursor: "pointer",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 3,
                color: active ? "#7cb87c" : "#6f896f",
                transition: "color 0.15s",
              }}
            >
              <span style={{ fontSize: 20, lineHeight: 1, opacity: active ? 1 : 0.65 }}>{t.icon}</span>
              <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.03em" }}>{t.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
