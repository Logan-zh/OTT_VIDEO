import {
  Controller,
  Get,
  Post,
  Param,
  Body,
  NotFoundException,
  UseGuards,
  Request,
  UploadedFiles,
  UseInterceptors,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common';
import { FileFieldsInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname, join } from 'path';
import { unlink } from 'fs/promises';
import { VideoService } from './video.service';
import { HlsService } from './hls.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('videos')
export class VideoController {
  private readonly logger = new Logger(VideoController.name);

  constructor(
    private readonly videoService: VideoService,
    private readonly hlsService: HlsService,
  ) {}

  @Get()
  findAll() {
    return this.videoService.findAll();
  }

  @Get('popular')
  findPopular() {
    return this.videoService.findPopular();
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    const video = await this.videoService.findOne(Number(id));
    if (!video) throw new NotFoundException('Video not found');
    return video;
  }

  @UseGuards(JwtAuthGuard)
  @Post('upload')
  @UseInterceptors(
    FileFieldsInterceptor(
      [
        { name: 'thumbnail', maxCount: 1 },
        { name: 'video', maxCount: 1 },
      ],
      {
        storage: diskStorage({
          destination: (req, file, cb) => {
            const dest =
              file.fieldname === 'thumbnail'
                ? join(__dirname, '..', '..', 'uploads', 'thumbnails')
                : join(__dirname, '..', '..', 'uploads', 'videos');
            cb(null, dest);
          },
          filename: (req, file, cb) => {
            const ext = extname(file.originalname);
            const prefix = file.fieldname === 'thumbnail' ? 'thumb_' : 'vid_';
            cb(null, `${prefix}${Date.now()}_${Math.round(Math.random() * 1e9)}${ext}`);
          },
        }),
        fileFilter: (req, file, cb) => {
          if (file.fieldname === 'thumbnail' && !file.mimetype.startsWith('image/')) {
            return cb(new Error('Only image files allowed for thumbnail'), false);
          }
          if (file.fieldname === 'video' && !file.mimetype.startsWith('video/')) {
            return cb(new Error('Only video files allowed'), false);
          }
          cb(null, true);
        },
        limits: { fileSize: 500 * 1024 * 1024 },
      },
    ),
  )
  async upload(
    @Body() body: any,
    @UploadedFiles() files: { thumbnail?: Express.Multer.File[]; video?: Express.Multer.File[] },
    @Request() req,
  ) {
    const { title = 'Untitled', description = '', category = 'Uncategorized' } = body;
    const thumbnailUrl = files?.thumbnail?.[0]
      ? `/uploads/thumbnails/${files.thumbnail[0].filename}`
      : null;

    // Create the DB record first to obtain a stable ID for the HLS output folder
    const video = await this.videoService.create({
      title,
      description,
      thumbnail_url: thumbnailUrl,
      video_url: null,          // will be set after transcoding
      category,
      rating: 0,
      release_year: new Date().getFullYear(),
      user_id: req.user.id,
      username: req.user.username,
    });

    if (files?.video?.[0]) {
      const rawPath = files.video[0].path;          // absolute path saved by multer
      try {
        const m3u8Url = await this.hlsService.transcode(rawPath, String(video.id));
        await this.videoService.update(video.id, { video_url: m3u8Url });
        video.video_url = m3u8Url;
      } catch (err) {
        this.logger.error(`HLS transcoding failed for video ${video.id}: ${err.message}`);
        throw new InternalServerErrorException('Video transcoding failed');
      } finally {
        // Remove the raw upload to save disk space
        unlink(rawPath).catch((e) => this.logger.warn(`Could not delete raw file: ${e.message}`));
      }
    }

    return video;
  }
}
