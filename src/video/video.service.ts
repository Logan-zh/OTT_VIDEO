import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Video } from './video.entity';

@Injectable()
export class VideoService implements OnModuleInit {
  constructor(
    @InjectRepository(Video)
    private readonly videoRepository: Repository<Video>,
  ) {}

  async onModuleInit() {
    await this.seed();
  }

  findAll(): Promise<Video[]> {
    return this.videoRepository.find({ order: { created_at: 'DESC' } });
  }

  findPopular(): Promise<Video[]> {
    return this.videoRepository.find({ order: { rating: 'DESC', created_at: 'DESC' }, take: 10 });
  }

  findOne(id: number): Promise<Video | null> {
    return this.videoRepository.findOneBy({ id });
  }

  create(data: Partial<Video>): Promise<Video> {
    const video = this.videoRepository.create(data);
    return this.videoRepository.save(video);
  }

  async update(id: number, data: Partial<Video>): Promise<Video> {
    await this.videoRepository.update(id, data);
    return this.videoRepository.findOneBy({ id });
  }

  private async seed(): Promise<void> {
    const count = await this.videoRepository.count();
    if (count > 0) return;

    const videos: Partial<Video>[] = [
      {
        title: 'Cosmic Journey',
        description: 'Explore the vastness of the universe in this stunning 4K documentary.',
        thumbnail_url: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1200&h=800&auto=format&fit=crop',
        video_url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
        category: 'Sci-Fi',
        rating: 4.8,
        release_year: 2024,
      },
      {
        title: 'Cyberpunk City',
        description: 'A futuristic thriller set in the neon-lit streets of 2142.',
        thumbnail_url: 'https://images.unsplash.com/photo-1605810230434-7631ac76ec81?q=80&w=1200&h=800&auto=format&fit=crop',
        video_url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
        category: 'Action',
        rating: 4.5,
        release_year: 2025,
      },
      {
        title: 'Ocean Mysteries',
        description: 'Dive deep into the blue and discover creatures of the abyss.',
        thumbnail_url: 'https://images.unsplash.com/photo-1551244072-5d12893278ab?q=80&w=1200&h=800&auto=format&fit=crop',
        video_url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
        category: 'Nature',
        rating: 4.9,
        release_year: 2023,
      },
      {
        title: 'Sample HLS Stream',
        description: 'A professional HLS stream test. Experience sub-second latency and adaptive quality.',
        thumbnail_url: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=1200&h=800&auto=format&fit=crop',
        video_url: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8',
        category: 'Streaming Test',
        rating: 5.0,
        release_year: 2026,
      },
    ];

    for (const v of videos) {
      await this.videoRepository.save(this.videoRepository.create(v));
    }
  }
}
