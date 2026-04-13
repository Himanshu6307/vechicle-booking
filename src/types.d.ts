declare module "next-auth" {
  interface User {
    id?: string,   
    role: string
  }

  interface Session {
    user: {
      id?: string,
      role: string,
      email?: string,
      image?: string,
      name:string
    };
  }
}

export {};