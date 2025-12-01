import {
    QuerySnapshot,
    DocumentData,
    DocumentSnapshot,
    QueryDocumentSnapshot,
} from "firebase-admin/firestore";
import { UserProfile } from "../models/userProfileModel";
import {
    createDocument,
    getDocuments,
    getDocumentById,
    updateDocument,
    deleteDocument,
    getDocumentsByFieldValues,
} from "../repositories/firestoreRepository";
import userProfileEvent from "../emitters/userProfileEvents";


const COLLECTION: string = "userProfile";

/**
 * Retrieves all user profiles from database
 * @returns - Array of all user profiles from database.
 */
export const getAllUserProfiles = async (): Promise<UserProfile[]> => {
    try {
        const snapshot: QuerySnapshot = await getDocuments(COLLECTION);
        const userProfiles: UserProfile[] = snapshot.docs.map((doc) => {
            const data: DocumentData = doc.data();
            return {
                id: doc.id,
                ...data,
                createdAt: data.createdAt.toDate(),
                updatedAt: data.updatedAt.toDate(),
            } as UserProfile;
        });

        return userProfiles;
    } catch (error: unknown) {
        throw error;
    }
};

/**
 * Retrieves a single user profile by ID from database
 * @param id - The ID of the User Profile to retrieve
 * @returns -The user profile found
 * @throws - Error if user profile with given ID is not found
 */
export const getUserProfileById = async (id: string): Promise<UserProfile> => {
    
    const doc: DocumentSnapshot | null = await getDocumentById(COLLECTION, id);
    if (!doc) {
        throw new Error(`UserProfile with ${id} not found`);
    }

    const data: DocumentData | undefined = doc.data();
    if (!data) {
        throw new Error(`UserProfile with ID: ${id} not found`);
    }

    const  userProfile: UserProfile = {
        id: doc.id,
        ...data,
    } as UserProfile;

    return structuredClone(userProfile);
    
};

/**
 * Retrieves a single user profile by username from database
 * @param id - The username of the User Profile to retrieve
 * @returns -The user profile found
 * @throws - Error if user profile with given username is not found
 */
export const getUserProfileByUsername = async (username: string): Promise<UserProfile> => {
    
    const snapshot: QuerySnapshot<DocumentData> = await getDocumentsByFieldValues(
        COLLECTION, 
        [{fieldName: "username", fieldValue: username }],
    );
    if (snapshot.empty) {
        throw new Error(`UserProfile with ${username} not found`);
    }
    const doc: QueryDocumentSnapshot<DocumentData> = snapshot.docs[0]
    const data = doc.data();
    if (!data) {
        throw new Error(`UserProfile with ID: ${username} not found`);
    }

    const  userProfile: UserProfile = {
        id: doc.id,
        ...data,
        createdAt: data.createdAt?.toDate() ?? null,
        updatedAt: data.updatedAt?.toDate() ?? null,
    } as UserProfile;

    return structuredClone(userProfile);
    
};

/**
 * Creates a userProfile in the database
 * @param userProfileData - The data for the new user profile
 * (username, name, email)
 * @returns - The created user profile with generated ID
 */
export const createUserProfile = async (userProfileData: {
    uid: string,
    username: string,
    name: string,
    email: string,
}): Promise<UserProfile> => {
    
    const dateNow = new Date();
    const newUserProfile: Partial<UserProfile> = {
        ...userProfileData,
        createdAt: dateNow,
        updatedAt: dateNow,
    };

    const userProfileId: string = await createDocument<UserProfile>(
        COLLECTION,
        newUserProfile
    );

    const createdUserProfile: UserProfile = {
            id: userProfileId,
            ...newUserProfile
        } as UserProfile;

    userProfileEvent.emit("newUserProfile", createdUserProfile);

    return structuredClone(createdUserProfile);

};

/**
 * - Updates an existing user profile
 * @param id - The ID of the user profile to update
 * @param userProfileData - The fields to update (name and/or email)
 * @returns - The updated user profile
 * @throws Error if user profile with given ID is not found
 */
export const updateUserProfile = async (
    id: string,
    userProfileData: Pick<UserProfile, "name" | "email">
): Promise<UserProfile> => {
    const UserProfile: UserProfile = await getUserProfileById(id);
    if(!UserProfile) {
         throw new Error(`User profile with ID ${id} not found`);
    }

    const updateUserProfile: UserProfile = {
        ...UserProfile,
        updatedAt: new Date(),
    };

    if(UserProfile.name !== undefined) 
        updateUserProfile.name = userProfileData.name;
    if(userProfileData.email !== undefined)
        updateUserProfile.email = userProfileData.email;

    await updateDocument<UserProfile>(COLLECTION, id, updateUserProfile);

    userProfileEvent.emit("updatedUserProfile", updateUserProfile);
    
    return structuredClone(updateUserProfile);
};

/**
 * Deletes a user profile from database
 * @param id - The ID of the user profile to delete
 * @throws - Error if user profile with given ID is not found
 */
export const deleteUserProfile = async (id: string): Promise<void> => {
    const userProfile: UserProfile = await getUserProfileById(id);
    if(!userProfile) {
        throw new Error(`User profile with ID ${id} not found`);
    }

    await deleteDocument(COLLECTION, id);
};