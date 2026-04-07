import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Video } from './video/video.entity';
import { User } from './user/user.entity';
import { Comment } from './comment/comment.entity';
import { Livestream } from './livestream/livestream.entity';
import { VideoModule } from './video/video.module';
import { AuthModule } from './auth/auth.module';
import { CommentModule } from './comment/comment.module';
import { LivestreamModule } from './livestream/livestream.module';
import { join } from 'path';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRoot({
      type: 'sqlite',
      database: join(__dirname, '..', 'data', 'database.sqlite'),
      entities: [Video, User, Comment, Livestream],
      synchronize: true,
    }),
    VideoModule,
    AuthModule,
    CommentModule,
    LivestreamModule,
  ],
})
export class AppModule {}

