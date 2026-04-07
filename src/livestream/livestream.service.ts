import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Livestream } from './livestream.entity';
import { randomBytes } from 'crypto';

@Injectable()
export class LivestreamService implements OnModuleInit {
  constructor(
    @InjectRepository(Livestream)
    private readonly liveRepo: Repository<Livestream>,
  ) {}

  async onModuleInit() {
    await this.seed();
  }

  findAll(): Promise<Livestream[]> {
    return this.liveRepo.find({ where: { status: 'live' }, order: { viewer_count: 'DESC' } });
  }

  findPopular(): Promise<Livestream[]> {
    return this.liveRepo.find({ where: { status: 'live' }, order: { viewer_count: 'DESC' }, take: 6 });
  }

  findOne(id: number): Promise<Livestream | null> {
    return this.liveRepo.findOneBy({ id });
  }

  create(data: Partial<Livestream>): Promise<Livestream> {
    const streamKey = randomBytes(12).toString('hex');
    return this.liveRepo.save(
      this.liveRepo.create({ ...data, stream_key: streamKey, status: 'live' }),
    );
  }

  async end(id: number): Promise<Livestream> {
    await this.liveRepo.update(id, { status: 'ended' });
    return this.liveRepo.findOneBy({ id });
  }

  private async seed() {
    const count = await this.liveRepo.count();
    if (count > 0) return;

    const demos: Partial<Livestream>[] = [
      {
        title: 'Live: Space Discovery Channel',
        description: 'Real-time footage from the International Space Station.',
        thumbnail_url: 'https://images.unsplash.com/photo-1446776877081-d282a0f896e2?q=80&w=1200&h=800&auto=format&fit=crop',
        stream_url: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8',
        stream_key: 'demo_space_001',
        user_id: 0,
        username: 'AstraTV',
        viewer_count: 12480,
      },
      {
        title: 'Live: Gaming Marathon 2026',
        description: 'Streaming the latest open-world RPG non-stop.',
        thumbnail_url: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=1200&h=800&auto=format&fit=crop',
        stream_url: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8',
        stream_key: 'demo_game_001',
        user_id: 0,
        username: 'PixelMaster',
        viewer_count: 8320,
      },
      {
        title: 'Live: Lo-fi Chill Beats',
        description: 'Study, code, relax – 24/7 lo-fi beats.',
        thumbnail_url: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?q=80&w=1200&h=800&auto=format&fit=crop',
        stream_url: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8',
        stream_key: 'demo_lofi_001',
        user_id: 0,
        username: 'ChillWave',
        viewer_count: 5200,
      },
    ];

    for (const d of demos) {
      await this.liveRepo.save(this.liveRepo.create(d));
    }
  }
}
