import { UserRepository, User } from '../repositories/user.repository.js';
import { ApiError } from '../utils/errors.js';

export class UserService {
  constructor(private userRepo: UserRepository) {}

  async getUserById(id: string): Promise<User> {
    const user = await this.userRepo.findById(id);
    if (!user) {
      throw ApiError.notFound(`User with ID '${id}' was not found`);
    }
    return user;
  }

  async createUser(data: { email: string; name: string; role?: 'admin' | 'user' }): Promise<User> {
    const existing = await this.userRepo.findByEmail(data.email);
    if (existing) {
      throw ApiError.conflict(`User with email '${data.email}' already exists`);
    }
    return this.userRepo.create({
      email: data.email,
      name: data.name,
      role: data.role || 'user',
    });
  }

  async getAllUsers(): Promise<User[]> {
    return this.userRepo.listAll();
  }
}
