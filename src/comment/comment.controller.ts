import { Controller, Get, Post, Param, Body, UseGuards, Request } from '@nestjs/common';
import { CommentService } from './comment.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('videos/:videoId/comments')
export class CommentController {
  constructor(private readonly commentService: CommentService) {}

  @Get()
  findAll(@Param('videoId') videoId: string) {
    return this.commentService.findByVideo(Number(videoId));
  }

  @UseGuards(JwtAuthGuard)
  @Post()
  create(
    @Param('videoId') videoId: string,
    @Body('content') content: string,
    @Request() req,
  ) {
    return this.commentService.create({
      video_id: Number(videoId),
      user_id: req.user.id,
      username: req.user.username,
      content,
    });
  }
}
