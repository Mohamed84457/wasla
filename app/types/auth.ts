export type userDataInterface = {
  id: string;
  fullName: string;
  email: string;
  emailConfirmed: boolean;
  isActive: boolean;
  createdAt: string;
  roles: string[];
  addressText: string | null;
  profileImageUrl: string | null;
};
export interface authUserData {
  userId: string;
  fullName: string;
  email: string;
  accessToken?: string;
  refreshToken: string;
  accessTokenExpiresAt?: string;
  roles?: string[];
  profilePicture?: string | null;
}
export interface RefreshResponse extends authUserData {}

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
  user: authUserData;
}

export type UserResponse = authUserData | { user: authUserData };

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

export type changePasswordRequest = {
  currentPassword: string;
  newPassword: string;
};
