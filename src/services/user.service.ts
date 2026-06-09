import { http } from "@/apis/config";
import type { IUser } from "@/types/auth.type";

export const userService = {
  getMe: () => http.get<IUser>("/users/me"),
};
