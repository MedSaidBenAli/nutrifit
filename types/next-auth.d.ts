declare module "next-auth" {
  interface User {
    id: string;
    role?: string | null;
  }

  interface Session {
    user?: {
      id: string;
      name?: string | null;
      email?: string | null;
      role?: string | null;
    };
  }
}
