"use server";

import { createClient } from "@/utils/supabase/server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export interface FormState {
    error: string | null;
    message: string | null;
    success: boolean;
}

export async function login(prevState: FormState, formData: FormData): Promise<FormState> {
    const supabase = await createClient();

    const data = {
        email: formData.get("email") as string,
        password: formData.get("password") as string,
    };

    const { error } = await supabase.auth.signInWithPassword(data);

    if (error) {
        return {
            error: error.message,
            message: null,
            success: false,
        };
    }

    revalidatePath("/", "layout");
    redirect("/dashboard");
}

export async function signup(prevState: FormState, formData: FormData): Promise<FormState> {
    const supabase = await createClient();

    const data = {
        email: formData.get("email") as string,
        password: formData.get("password") as string,
    };

    const { error } = await supabase.auth.signUp(data);

    if (error) {
        return {
            error: error.message,
            message: null,
            success: false,
        };
    }

    return {
        error: null,
        message: "Check your email for the confirmation link.",
        success: true,
    };
}

export async function signout() {
    const supabase = await createClient();
    await supabase.auth.signOut();
    revalidatePath("/", "layout");
    redirect("/auth/login");
}
