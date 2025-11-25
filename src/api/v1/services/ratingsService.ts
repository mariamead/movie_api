import {
    QuerySnapshot,
    DocumentData,
    DocumentSnapshot,
} from "firebase-admin/firestore";
import { Rating } from "../models/ratingsModel";
import {
    createDocument,
    getDocuments,
    getDocumentById,
    updateDocument,
    deleteDocument,
    getDocumentsByFieldValues,
} from "../repositories/firestoreRepository";
import ratingEvent from "../emitters/ratingEvent";


const COLLECTION: string = "ratings";

/**
 * Retrieves all ratings from database
 * @returns -Array of all ratings
 */
export const getAllRatings = async (): Promise<Rating[]> => {
    try {
        const snapshot: QuerySnapshot = await getDocuments(COLLECTION);
        const ratings: Rating[] = snapshot.docs.map((doc) => {
            const data: DocumentData = doc.data();
            return {
                id: doc.id,
                ...data,
                createdAt: data.createdAt?.toDate() ?? null,
                updatedAt: data.updatedAt?.toDate() ?? null,
            } as Rating;
        });

        return ratings;
    } catch ( error: unknown) {
        throw error;
    }
};

/**
 * Retrieves a single rating by ID from the database
 * @param id - The ID of the rating to retrieve
 * @returns - The rating if found in the database
 * @throws - Error if no rating found by ID
 */
export const getRatingById = async (id: string): Promise<Rating> => {
    const doc: DocumentSnapshot | null = await getDocumentById(COLLECTION, id);

    if(!doc) {
        throw new Error(`Rating with ID ${id} not found`);
    }

    const data: DocumentData | undefined = doc.data();
    if(!data) {
        throw new Error(`Rating with ID: ${id} not found`);
    }

    const rating: Rating = {
        id: doc.id,
        ...data,
    } as Rating;

    return structuredClone(rating);
};

/**
 * Retrieves ratings by username from the database 
 * @param username - The username of the rating to retrieve
 * @returns - The ratings as an array if found in the database
 * @throws - Error if no rating found by username
 */
export const getAllRatingsByUsername = async (username: string): Promise<Rating[]> => {
    const snapshot: QuerySnapshot = await getDocumentsByFieldValues(COLLECTION,
            [{ fieldName: "username", fieldValue: username }]
        );
        if(!snapshot || snapshot.docs.length === 0) {
            throw new Error(`Ratings with username ${username} not found`);
        }
        const ratings: Rating[] = snapshot.docs.map((doc) => {
                const data: DocumentData | undefined = doc.data();
                return {
                    id: doc.id,
                    ...data,
                    createdAt: data.createdAt?.toDate() ?? null,
                    updatedAt: data.updatedAt?.toDate() ?? null,
                } as Rating;
            });        
    if(!ratings || ratings.length ===0) {
        throw new Error(`Ratings with Username ${username} was not found`);
    }

    return structuredClone(ratings);
};

/**
 * Creates a new rating
 * @param ratingData - The data for the new rating (movieId, username, rating)
 * optional comment
 * @returns The created rating
 */
export const createRating = async (ratingData: {
    movieId: string;
    username: string;
    rating: number;
    comment?: string;
}): Promise<Rating> => {
    const dateNow = new Date();
    const newRating: Partial<Rating> = {
        ...ratingData,
        createdAt: dateNow,
    };

    const ratingId : string = await createDocument<Rating>(COLLECTION, newRating);
    const createdRating: Rating = { id: ratingId, ...newRating} as Rating;

    ratingEvent.emit("newRating", createdRating);

    return structuredClone(createdRating);
};

/**
 * Updates an existing ratings
 * @param id - The ID of the rating to update
 * @param ratingData - The fields to update name and/or comment
 * @returns The updated rating
 * @throws - Error if the rating with given ID not found
 */
export const updateRating = async (
    id: string,
    ratingData: Pick<Rating, "rating" | "comment">
): Promise<Rating> => {
    const rating: Rating = await getRatingById(id);
    if (!rating) {
        throw new Error(`Rating with ID ${id} not found`);
    }

    const updateRating: Rating = {
        ...rating,
        updatedAt: new Date(),
    };

    if (ratingData.rating !== undefined) 
        updateRating.rating = ratingData.rating;
    if(ratingData.comment !== undefined) 
        updateRating.comment = ratingData.comment;

    await updateDocument<Rating>(COLLECTION, id, updateRating);

    ratingEvent.emit("updatedRating", updateRating);

    return structuredClone(updateRating);
};


/**
 * Deletes a rating from database
 * @param id - The ID of the rating to delete
 * @throws - Error if the rating with given ID is not found
 */
export const deleteRating = async (id: string): Promise<void> => {
    const rating: Rating = await getRatingById(id);
    if (!rating) {
        throw new Error(`Rating with ID ${id} not found`);
    }
    await deleteDocument(COLLECTION, id);
};