import type { IEvent, IUser } from "@/features/calendar/interfaces";

/**
 * Empty stub data layer.
 *
 * Replace these with real backend calls when wiring the calendar to a data
 * source. Both must keep returning the `IEvent[]` / `IUser[]` shapes.
 */
export const getEvents = async (): Promise<IEvent[]> => {
	return [];
};

export const getUsers = async (): Promise<IUser[]> => {
	return [];
};
