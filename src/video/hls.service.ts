import { Injectable, Logger } from '@nestjs/common';
import * as ffmpeg from 'fluent-ffmpeg';
import { mkdirSync } from 'fs';
import { join } from 'path';

@Injectable()
export class HlsService {
  private readonly logger = new Logger(HlsService.name);

  /**
   * Transcodes an uploaded video file to HLS format.
   * Output:  uploads/hls/<videoId>/index.m3u8
   *          uploads/hls/<videoId>/segment_NNN.ts
   *
   * @param sourceFile  Absolute path to the original uploaded file
   * @param videoId     Unique identifier used as the output folder name
   * @returns           Public URL to the .m3u8 playlist
   */
  transcode(sourceFile: string, videoId: string): Promise<string> {
    const outputDir = join(__dirname, '..', '..', 'uploads', 'hls', videoId);
    mkdirSync(outputDir, { recursive: true });

    const outputM3u8 = join(outputDir, 'index.m3u8');
    const publicUrl = `/uploads/hls/${videoId}/index.m3u8`;

    return new Promise((resolve, reject) => {
      ffmpeg(sourceFile)
        .outputOptions([
          '-codec: copy',        // preserve quality, just remux
          '-start_number 0',
          '-hls_time 10',        // 10-second segments
          '-hls_list_size 0',    // keep all segments in the playlist
          '-f hls',
        ])
        .output(outputM3u8)
        .on('start', (cmd) => this.logger.log(`ffmpeg started: ${cmd}`))
        .on('progress', (p) => this.logger.verbose(`Transcoding ${Math.round(p.percent ?? 0)}%`))
        .on('end', () => {
          this.logger.log(`HLS ready: ${publicUrl}`);
          resolve(publicUrl);
        })
        .on('error', (err) => {
          this.logger.error(`ffmpeg error: ${err.message}`);
          reject(err);
        })
        .run();
    });
  }
}
