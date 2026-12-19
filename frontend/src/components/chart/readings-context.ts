"use client";

import { createContext } from "react";
import type { Reading } from "@/lib/chart/print";

export const PublishReadingContext = createContext<(reading: Reading) => void>(() => {});
