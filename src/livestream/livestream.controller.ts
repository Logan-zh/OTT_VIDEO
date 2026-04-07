import { Controller, Get, Post, Put, Param, Body, UseGuards, Request } from '@nestjs/common';
import { LivestreamService } from './livestream.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('livestreams')
export class LivestreamController {
  constructor(private readonly liveService: LivestreamService) {}

  @Get()
  findAll() {
    return this.liveService.findAll();
  }

  @Get('popular')
  findPopular() {
    return this.liveService.findPopular();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.liveService.findOne(Number(id));
  }

  @UseGuards(JwtAuthGuard)
  @Post()
  create(@Body() body: any, @Request() req) {
    return this.liveService.create({
      ...body,
      user_id: req.user.id,
      username: req.user.username,
    });
  }

  @UseGuards(JwtAuthGuard)
  @Put(':id/end')
  end(@Param('id') id: string) {
    return this.liveService.end(Number(id));
  }
}
