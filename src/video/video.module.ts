import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Video } from './video.entity';
import { VideoService } from './video.service';
import { VideoController } from './video.controller';
import { HlsService } from './hls.service';

@Module({
  imports: [TypeOrmModule.forFeature([Video])],
  providers: [VideoService, HlsService],
  controllers: [VideoController],
})
export class VideoModule {}
