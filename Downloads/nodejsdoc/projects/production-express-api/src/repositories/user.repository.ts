export interface User {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'user';
  createdAt: Date;
}

export class UserRepository {
  private users: Map<string, User> = new Map([
    [
      'usr_1',
      {
        id: 'usr_1',
        email: 'lead.architect@production.com',
        name: 'Alex Node Architect',
        role: 'admin',
        createdAt: new Date(),
      },
    ],
  ]);

  async findById(id: string): Promise<User | null> {
    return this.users.get(id) || null;
  }

  async findByEmail(email: string): Promise<User | null> {
    for (const user of this.users.values()) {
      if (user.email === email) return user;
    }
    return null;
  }

  async create(data: Omit<User, 'id' | 'createdAt'>): Promise<User> {
    const newUser: User = {
      id: `usr_${Date.now()}`,
      ...data,
      createdAt: new Date(),
    };
    this.users.set(newUser.id, newUser);
    return newUser;
  }

  async listAll(): Promise<User[]> {
    return Array.from(this.users.values());
  }
}
