"use client";

import type * as React from "react";
import { Calendar } from "@/features/calendar/ui/calendar";

/**
 * `DayPicker` is kept as an alias of the v10 `Calendar` wrapper so existing
 * imports inside the calendar feature keep working.
 */
export type DayPickerProps = React.ComponentProps<typeof Calendar>;

export { Calendar as DayPicker };
