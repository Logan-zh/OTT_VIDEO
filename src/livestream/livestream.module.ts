import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Livestream } from './livestream.entity';
import { LivestreamService } from './livestream.service';
import { LivestreamController } from './livestream.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Livestream])],
  providers: [LivestreamService],
  controllers: [LivestreamController],
})
export class LivestreamModule {}
