import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity('livestreams')
export class Livestream {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  title: string;

  @Column({ nullable: true })
  description: string;

  @Column({ nullable: true })
  thumbnail_url: string;

  @Column({ nullable: true })
  stream_url: string;

  @Column({ unique: true })
  stream_key: string;

  @Column()
  user_id: number;

  @Column()
  username: string;

  @Column({ default: 'live' })
  status: string; // 'live' | 'ended' | 'scheduled'

  @Column({ default: 0 })
  viewer_count: number;

  @CreateDateColumn()
  created_at: Date;
}
