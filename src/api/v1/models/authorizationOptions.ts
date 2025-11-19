/**
 * @param hasRole - An array of allowed roles (limited to 'admin', 'moderator' and 'user')
 * @param allowSameUser - Optional boolean flag indicating whether a user can access their own resources
 * @example { hasRole: ["admin", "moderator"], allowSameUser: true } as AuthorizationOptions
 */
export interface AuthorizationOptions {
    hasRole: Array<"admin" | "moderator" | "users">;
    allowSameUser?: boolean;
}