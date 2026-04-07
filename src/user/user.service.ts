import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private readonly userRepo: Repository<User>,
  ) {}

  findByEmail(email: string): Promise<User | null> {
    return this.userRepo.findOneBy({ email });
  }

  findById(id: number): Promise<User | null> {
    return this.userRepo.findOneBy({ id });
  }

  findByGoogleId(googleId: string): Promise<User | null> {
    return this.userRepo.findOneBy({ google_id: googleId });
  }

  create(data: Partial<User>): Promise<User> {
    return this.userRepo.save(this.userRepo.create(data));
  }
}
