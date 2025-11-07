export interface Game {
  id: number;
  title: string;
  description: string;
  imageUrl: string;
  featured?: boolean;
}

export interface UserRegistration {
  name: string;
  email: string;
  password?: string; // Tornando opcional para não quebrar outras partes
}

export interface User extends UserRegistration {
  id: number;
}

export interface UserUpdatePayload {
  name: string;
  email: string;
}
