/**
 * Represents a movie in the system
 */
export interface Movie {
    id: string,
    title: string,
    description: string,
    genre: string,
    rating?: number,
    createdAt?: Date
}