import { http } from "@/apis/config";
import type { IUploadResult } from "@/types/upload.type";

export const uploadService = {
  upload: (file: File) => {
    const form = new FormData();
    form.append("file", file);
    return http.post<IUploadResult>("/upload", form, {
      headers: { "Content-Type": "multipart/form-data" },
    });
  },
};
