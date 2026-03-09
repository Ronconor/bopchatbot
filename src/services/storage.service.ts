import { createClient } from "@/utils/supabase/server";

export const StorageService = {
    async uploadFile(bucketName: string, filePath: string, file: File) {
        const supabase = await createClient();
        try {
            const { data, error } = await supabase.storage
                .from(bucketName)
                .upload(filePath, file, { upsert: false });

            if (error) throw error;
            return { data, error: null };
        } catch (error: any) {
            console.error("Storage upload error:", error);
            return { data: null, error: error.message };
        }
    },

    async getPublicUrl(bucketName: string, filePath: string) {
        const supabase = await createClient();
        const { data } = supabase.storage.from(bucketName).getPublicUrl(filePath);
        return data.publicUrl;
    },

    async deleteFile(bucketName: string, filePath: string) {
        const supabase = await createClient();
        try {
            const { error } = await supabase.storage.from(bucketName).remove([filePath]);
            if (error) throw error;
            return { success: true, error: null };
        } catch (error: any) {
            console.error("Storage delete error:", error);
            return { success: false, error: error.message };
        }
    },
};
