"use client";

import { createContext } from "react";
import type { Reading } from "@/lib/chart/print";

/** Báo một phần luận giải vừa xong cho bản in (print-report.tsx). */
export const PublishReadingContext = createContext<(reading: Reading) => void>(() => {});
