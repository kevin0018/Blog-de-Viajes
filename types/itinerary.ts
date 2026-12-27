export const TRIP_DURATIONS = [1, 3, 5] as const;
export type TripDuration = typeof TRIP_DURATIONS[number];

export interface ItineraryStop {
    id: string;
    title: string;
    description: string;
}

export interface SavedItinerary {
    version: 1;
    destinationId: string;
    days: TripDuration;
    stopIds: string[];
    updatedAt: string;
}
