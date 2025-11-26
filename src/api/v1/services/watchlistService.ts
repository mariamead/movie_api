import {
    QuerySnapshot,
    DocumentData,
    DocumentSnapshot,
} from "firebase-admin/firestore";
import { Watchlist, WatchStatus } from "../models/watchlistModel";
import {
    createDocument,
    getDocuments,
    getDocumentById,
    updateDocument,
    deleteDocument,
    getDocumentsByFieldValues,
} from "../repositories/firestoreRepository";
import watchlistEvent from "../emitters/watchlistEvent";

const COLLECTION: string = "watchlists";

/**
 * Retrieves all watchlists from database
 * @returns Array of all Watchlists
 */
export const getAllWatchlistItems = async (): Promise<Watchlist[]> => {
    const snapshot: QuerySnapshot = await getDocuments(COLLECTION);
    const watchlists: Watchlist[] = snapshot.docs.map((doc) => {
        const data: DocumentData = doc.data();
        return {
            id: doc.id,
            ...data,
            createdAt: data.createdAt?.toDate() ?? null,
            updatedAt: data.updatedAt?.toDate() ?? null
        } as Watchlist;
    });

    return watchlists;
};

/**
 * Retrieves all watchlists by a username from database
 * @param userId - The username attached to the watchlist
 * @returns - All watchlists that are attached to the username
 */
export const getAllWatchlistByUsername = async (username: string): Promise<Watchlist[]> => {
    const snapshot: QuerySnapshot = await getDocumentsByFieldValues(COLLECTION,
        [{ fieldName: "username", fieldValue: username }]
    );
    if(!snapshot || snapshot.docs.length === 0) {
        throw new Error(`Watchlists with username ${username} not found`);
    }
    const watchlists: Watchlist[] = snapshot.docs.map((doc) => {
            const data: DocumentData | undefined = doc.data();
            return {
                id: doc.id,
                ...data,
                createdAt: data.createdAt?.toDate() ?? null,
                updatedAt: data.updatedAt?.toDate() ?? null
            } as Watchlist;
        });
    if(!watchlists || watchlists.length ===0) {
        throw new Error (`Watchlists with Username ${username} was not found`)
    }
        return structuredClone(watchlists);
};

/**
 * Retrieves a single watchlist by its ID from database.
 * @param id - Watchlist id to retrieve
 * @returns - The watchlist if fond
 * @throws - Error when no document was found
 * @throws - Error when no watchlist data was found
 */
export const getWatchlistById = async (id: string): Promise<Watchlist> => {
    const doc: DocumentSnapshot | null = await getDocumentById(
        COLLECTION,
        id,
    );
    if(!doc) {
        throw new Error(`Watchlist with ID: ${id} not found`)
    }
    
    const data: DocumentData | undefined = doc.data();
    if(!data) {
        throw new Error(`Watchlist with ID: ${id} not found`);
    }
    const watchlist: Watchlist = {
        id: data.id,
        ...data,
        createdAt: data.createdAt?.toDate() ?? null,
        updatedAt: data.updatedAt?.toDate() ?? null,
    } as Watchlist;

    return structuredClone(watchlist);
};

/**
 * Creates a new watchlist to the database
 * @param watchlistData - The data for the new watchlist item
 * @returns The created watchlist item with generated ID
 */
export const createWatchlist = async (watchlistData: {
        username: string;
        title: string;
        status?: WatchStatus;
        rating?: number;
}): Promise<Watchlist> => {
    const dateNow = new Date();
    const newWatchlist: Partial<Watchlist> = {
        ...watchlistData,
        createdAt: dateNow
    };

    const watchlistId: string = await createDocument<Watchlist>(
        COLLECTION,
        newWatchlist
    );

    const createdWatchlist: Watchlist = { id: watchlistId, ...newWatchlist} as Watchlist
    watchlistEvent.emit("newWatchlist", createdWatchlist);

    return structuredClone(createdWatchlist);
};

/**
 * Updates an existing watchlist.
 * @param id - The ID of the watchlist to update
 * @param watchlistData - The fields to update (status and/or rating)
 * @returns - The updated watchlist
 * @throws - Error if the watchlist with given ID is not found
 */
export const updateWatchlist = async (
    id: string,
    watchlistData: Pick<Watchlist, "status" | "rating">
): Promise<Watchlist> => {
    const watchlist: Watchlist = await getWatchlistById(id);
    if(!watchlist) {
        throw new Error(`Watchlist with ID ${id} not found`);
    }

    const updateWatchlist: Watchlist = {
        ...watchlist,
        updatedAt: new Date(),
    };

    if (watchlistData.status !== undefined) {
        updateWatchlist.status = watchlistData.status;
    }
    if (watchlistData.rating !== undefined) {
        updateWatchlist.rating = watchlistData.rating;
    }

    await updateDocument<Watchlist>(COLLECTION, id, updateWatchlist);
    watchlistEvent.emit("updatedWatchlist", updateWatchlist);

    return structuredClone(updateWatchlist);
};


/**
 * Deletes a watchlist from database
 * @param id - The ID of the watchlist to delete
 * @throws - Error if watchlist with given ID is not found
 */
export const deleteWatchlist = async (id: string): Promise<void> => {
    const watchlist: Watchlist = await getWatchlistById(id);
    if(!watchlist) {
        throw new Error(`Watchlist with ID ${id} not found`);
    }

    await deleteDocument(COLLECTION, id);
};