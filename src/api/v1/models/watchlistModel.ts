/**
 * Enum representing the statuses for a movie on a
 * watchlist in the system
 */
export enum WatchStatus {
    Watching = 'watching',
    Watched = 'watched',
    Dropped = 'dropped',
}

/**
 * Movie watchlist for a user in the system
 */
export interface Watchlist {
    id: string,
    username: string,
    title: string,
    status?: WatchStatus,
    rating?: number,
    createdAt?: Date,
    updatedAt?: Date
}