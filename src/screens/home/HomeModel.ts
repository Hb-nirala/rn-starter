export interface Greeting {
  message: string;
}

export function createGreeting(username: string): Greeting {
  return { message: `Welcome, ${username}! 👋` };
}
