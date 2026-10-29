"use client";

import { useEffect } from "react";

export function PageMotion() {
  useEffect(() => {
    document.documentElement.classList.add("js");
  }, []);

  return null;
}
