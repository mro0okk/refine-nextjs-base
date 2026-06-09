/** Auth domain types (§E). ApiError lives here (moved off the register page per §A). */

export interface IUser {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  role?: string;
}

export interface ILoginCredentials {
  email: string;
  password: string;
}

export interface IAuthTokens {
  accessToken: string;
  refreshToken: string;
}

/** Thrown by the API layer; carries status + field errors for forms. */
export class ApiError extends Error {
  statusCode?: number;
  errors?: Record<string, string[]>;

  constructor(
    message: string,
    statusCode?: number,
    errors?: Record<string, string[]>,
  ) {
    super(message);
    this.name = "ApiError";
    this.statusCode = statusCode;
    this.errors = errors;
  }
}
