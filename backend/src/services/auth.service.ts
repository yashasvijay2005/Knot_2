import prisma from '../config/db';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

export class AuthService {
  async register(data: any) {
    const { email, password, name, roleName } = data;

    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      throw new Error('User already exists');
    }

    // Security Fix: Hardcode default role for self-registration to 'STUDENT'
    // To prevent privilege escalation (e.g., someone passing 'SUPER_ADMIN')
    const safeRoleName = 'STUDENT';

    let role = await prisma.role.findUnique({ where: { name: safeRoleName } });
    if (!role) {
      role = await prisma.role.create({ data: { name: safeRoleName } });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
      data: {
        email,
        password: hashedPassword,
        name,
        roleId: role.id,
      },
      include: { role: true },
    });

    const token = this.generateToken(user.id, user.role.name);
    return { user: { id: user.id, email: user.email, name: user.name, role: user.role.name }, token };
  }

  async login(data: any) {
    const { email, password } = data;

    const user = await prisma.user.findUnique({
      where: { email },
      include: { role: true },
    });

    if (!user) {
      throw new Error('Invalid credentials');
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      throw new Error('Invalid credentials');
    }

    const token = this.generateToken(user.id, user.role.name);
    return { user: { id: user.id, email: user.email, name: user.name, role: user.role.name }, token };
  }

  private generateToken(userId: string, role: string) {
    return jwt.sign({ userId, role }, process.env.JWT_SECRET || 'secret', { expiresIn: '1d' });
  }
}
