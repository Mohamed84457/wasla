export interface User {
  userId: string;
  fullName: string;
  email: string;
  accessToken?: string;
  refreshToken: string;
  accessTokenExpiresAt?: string;
  roles?: string[];
  avatar?: string | null;
}
export interface RefreshResponse extends User {}

// export interface LoginCredentials {
//   email: string;
//   password: string;
// }

// export interface RegisterUserData {
//   fullName: string;
//   email: string;
//   phoneNumber: string;
//   password: string;
//   longitude?: number;
//   latitude?: number;
// }
// export interface RegisterProviderData {
//   fullName: string;
//   email: string;
//   phoneNumber: string;
//   password: string;;
//   latitude: number | null;
//   longitude: number | null;

// }

export interface AuthResponse {
  user: User;
}

export type UserResponse = User | { user: User };

// google credential response
export type googleResponseCredential = {
  credential?: string | undefined;
  select_by?:
    | "user"
    | "auto"
    | "user_1tap"
    | "user_2tap"
    | "btn"
    | "btn_confirm"
    | "btn_add_session"
    | "btn_confirm_add_session"
    | undefined;
  clientId?: string | undefined;
};
