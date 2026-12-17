"use client";

import { useEffect } from "react";
import { mountPortfolio } from "../lib/portfolio-runtime";

export default function PortfolioInteractions() {
  useEffect(() => mountPortfolio(), []);
  return null;
}
