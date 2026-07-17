import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { authRepository } from '../repositories/auth.repository';
import { RegisterInput, LoginInput } from '../validators/auth.validator';

export class AuthService {
  async register(data: RegisterInput) {
    const existingUser = await authRepository.findUserByEmail(data.email);
    if (existingUser) {
      throw new Error('Email already registered');
    }

    // Default self-registration role is STUDENT
    const role = await authRepository.getRoleByName('STUDENT');
    if (!role) {
      throw new Error('Default role STUDENT not found');
    }

    const passwordHash = await bcrypt.hash(data.password, 10);

    const user = await authRepository.createUser({
      ...data,
      passwordHash,
      roleId: role.id,
    });

    return user;
  }

  async login(data: LoginInput) {
    const user = await authRepository.findUserByEmail(data.email);
    if (!user) {
      throw new Error('Invalid credentials');
    }

    const isPasswordValid = await bcrypt.compare(data.password, user.password);
    if (!isPasswordValid) {
      throw new Error('Invalid credentials');
    }

    if (!process.env.JWT_SECRET) {
      throw new Error('JWT_SECRET environment variable is not defined');
    }

    const token = jwt.sign(
      { userId: user.id, email: user.email, role: (user as any).role.name },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    );

    return { user, token };
  }
}

export const authService = new AuthService();