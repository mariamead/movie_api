/**
 * User Profile for a user in the system
 */
export interface UserProfile {
    id: string,
    uid: string, //Firebase UID
    username: string,
    name: string,
    email: string,
    password?: string,
    createdAt?: Date,
    updatedAt?: Date,
}