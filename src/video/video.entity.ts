import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
} from 'typeorm';

@Entity('videos')
export class Video {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  title: string;

  @Column({ nullable: true })
  description: string;

  @Column({ nullable: true })
  thumbnail_url: string;

  @Column({ nullable: true })
  video_url: string;

  @Column({ nullable: true })
  category: string;

  @Column({ type: 'real', nullable: true })
  rating: number;

  @Column({ nullable: true })
  release_year: number;

  @Column({ nullable: true })
  user_id: number;

  @Column({ nullable: true })
  username: string;

  @CreateDateColumn()
  created_at: Date;
}

