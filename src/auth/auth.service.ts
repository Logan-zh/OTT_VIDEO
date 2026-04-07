import { Injectable, UnauthorizedException, ConflictException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UserService } from '../user/user.service';
import { User } from '../user/user.entity';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    private readonly userService: UserService,
    private readonly jwtService: JwtService,
  ) {}

  async register(email: string, password: string, username: string): Promise<{ token: string; user: Partial<User> }> {
    const existing = await this.userService.findByEmail(email);
    if (existing) throw new ConflictException('Email already registered');

    const password_hash = await bcrypt.hash(password, 10);
    const user = await this.userService.create({ email, password_hash, username });
    return this.issueToken(user);
  }

  async validateLocal(email: string, password: string): Promise<User> {
    const user = await this.userService.findByEmail(email);
    if (!user || !user.password_hash) throw new UnauthorizedException('Invalid credentials');
    const match = await bcrypt.compare(password, user.password_hash);
    if (!match) throw new UnauthorizedException('Invalid credentials');
    return user;
  }

  async login(user: User): Promise<{ token: string; user: Partial<User> }> {
    return this.issueToken(user);
  }

  async findOrCreateGoogleUser(profile: any): Promise<User> {
    let user = await this.userService.findByGoogleId(profile.id);
    if (user) return user;
    const email = profile.emails?.[0]?.value;
    if (email) {
      user = await this.userService.findByEmail(email);
      if (user) {
        return user;
      }
    }
    return this.userService.create({
      google_id: profile.id,
      email: email || `google_${profile.id}@astrastream.local`,
      username: profile.displayName || `user_${profile.id}`,
      avatar_url: profile.photos?.[0]?.value,
    });
  }

  issueToken(user: User): { token: string; user: Partial<User> } {
    const payload = { sub: user.id, email: user.email };
    return {
      token: this.jwtService.sign(payload),
      user: { id: user.id, email: user.email, username: user.username, avatar_url: user.avatar_url },
    };
  }
}
