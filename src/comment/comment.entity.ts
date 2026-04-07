import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity('comments')
export class Comment {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  video_id: number;

  @Column()
  user_id: number;

  @Column()
  username: string;

  @Column('text')
  content: string;

  @CreateDateColumn()
  created_at: Date;
}
