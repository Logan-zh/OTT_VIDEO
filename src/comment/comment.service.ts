import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Comment } from './comment.entity';

@Injectable()
export class CommentService {
  constructor(
    @InjectRepository(Comment)
    private readonly commentRepo: Repository<Comment>,
  ) {}

  findByVideo(videoId: number): Promise<Comment[]> {
    return this.commentRepo.find({
      where: { video_id: videoId },
      order: { created_at: 'DESC' },
    });
  }

  create(data: Partial<Comment>): Promise<Comment> {
    return this.commentRepo.save(this.commentRepo.create(data));
  }
}
