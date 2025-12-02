/**
 * The rating values that are valid for a 
 * rating 0-5 option
 */
export type RatingValue =
|0 | 0.5 
| 1 | 1.5 
| 2 | 2.5 
| 3 | 3.5 
| 4 | 4.5 
| 5;

/**
 * Represents a movie Rating in the system
 */
export interface Rating {
    id: string;
    movieId: string;
    username: string;
    rating: number;
    comment?: string;
    createdAt?: Date;
    updatedAt?: Date;
}