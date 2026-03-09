import { createClient } from "./server";

export async function getUserSession() {
    const supabase = await createClient();
    try {
        const {
            data: { user },
            error,
        } = await supabase.auth.getUser();

        if (error || !user) {
            return null;
        }

        return user;
    } catch (error) {
        console.error("Error retrieving user session:", error);
        return null;
    }
}

/**
 * Example helper to fetch the role from auth.users (user_metadata) 
 * or a custom public.profiles table if implemented later.
 */
export async function getUserRole() {
    const user = await getUserSession();
    if (!user) return null;

    // Assuming role is stored in user_metadata
    const role = user.user_metadata?.role as string | undefined;
    // Fallback to a default or check specific logic
    return role || "user";
}
