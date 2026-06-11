import {
  Controller,
  Post,
  UploadedFile,
  UseGuards,
  UseInterceptors,
  BadRequestException,
  Param,
  Req,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname, join } from 'path';
import { existsSync, mkdirSync } from 'fs';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiConsumes, ApiBody } from '@nestjs/swagger';
import { JwtAuthGuard } from '@/auth/guards/jwt-auth.guard';
import { RolesGuard } from '@/common/guards/roles.guard';
import { Roles } from '@/common/decorators/roles.decorator';
import { UserRole } from '@prisma/client';
import { Request } from 'express';

// Allowed MIME types per upload type
const ALLOWED = {
  image: ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/gif'],
  video: ['video/mp4', 'video/webm', 'video/avi', 'video/mov', 'video/mkv', 'video/x-matroska'],
};

const MAX_SIZE = {
  image: 20 * 1024 * 1024,   // 20 MB
  video: 4 * 1024 * 1024 * 1024, // 4 GB
};

function makeStorage(subfolder: string) {
  return diskStorage({
    destination: (_req, _file, cb) => {
      const dir = join(process.cwd(), 'uploads', subfolder);
      if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
      cb(null, dir);
    },
    filename: (_req, file, cb) => {
      const unique = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
      cb(null, `${unique}${extname(file.originalname).toLowerCase()}`);
    },
  });
}

function imageFilter(_req: any, file: Express.Multer.File, cb: any) {
  if (ALLOWED.image.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new BadRequestException(`Invalid image type: ${file.mimetype}. Allowed: JPEG, PNG, WebP`), false);
  }
}

function videoFilter(_req: any, file: Express.Multer.File, cb: any) {
  if (ALLOWED.video.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new BadRequestException(`Invalid video type: ${file.mimetype}. Allowed: MP4, WebM, AVI, MOV, MKV`), false);
  }
}

// Helper: build the public URL for a served file
function fileUrl(req: Request, subfolder: string, filename: string): string {
  const protocol = req.protocol;
  const host = req.get('host');
  return `${protocol}://${host}/uploads/${subfolder}/${filename}`;
}

@ApiTags('Upload')
@Controller('api/upload')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.ADMIN)
@ApiBearerAuth('access-token')
export class UploadController {

  /** Upload poster image (portrait 2:3) */
  @Post('poster')
  @ApiOperation({ summary: 'Upload movie poster image (Admin only)' })
  @ApiConsumes('multipart/form-data')
  @ApiBody({ schema: { type: 'object', properties: { file: { type: 'string', format: 'binary' } } } })
  @UseInterceptors(
    FileInterceptor('file', {
      storage: makeStorage('posters'),
      fileFilter: imageFilter,
      limits: { fileSize: MAX_SIZE.image },
    }),
  )
  uploadPoster(@UploadedFile() file: Express.Multer.File, @Req() req: Request) {
    if (!file) throw new BadRequestException('No file uploaded');
    return {
      url: fileUrl(req, 'posters', file.filename),
      filename: file.filename,
      originalName: file.originalname,
      size: file.size,
      mimetype: file.mimetype,
    };
  }

  /** Upload banner image (landscape 16:9) */
  @Post('banner')
  @ApiOperation({ summary: 'Upload movie banner image (Admin only)' })
  @ApiConsumes('multipart/form-data')
  @ApiBody({ schema: { type: 'object', properties: { file: { type: 'string', format: 'binary' } } } })
  @UseInterceptors(
    FileInterceptor('file', {
      storage: makeStorage('banners'),
      fileFilter: imageFilter,
      limits: { fileSize: MAX_SIZE.image },
    }),
  )
  uploadBanner(@UploadedFile() file: Express.Multer.File, @Req() req: Request) {
    if (!file) throw new BadRequestException('No file uploaded');
    return {
      url: fileUrl(req, 'banners', file.filename),
      filename: file.filename,
      originalName: file.originalname,
      size: file.size,
      mimetype: file.mimetype,
    };
  }

  /** Upload trailer video */
  @Post('trailer')
  @ApiOperation({ summary: 'Upload trailer video (Admin only)' })
  @ApiConsumes('multipart/form-data')
  @ApiBody({ schema: { type: 'object', properties: { file: { type: 'string', format: 'binary' } } } })
  @UseInterceptors(
    FileInterceptor('file', {
      storage: makeStorage('trailers'),
      fileFilter: videoFilter,
      limits: { fileSize: 500 * 1024 * 1024 }, // 500 MB for trailers
    }),
  )
  uploadTrailer(@UploadedFile() file: Express.Multer.File, @Req() req: Request) {
    if (!file) throw new BadRequestException('No file uploaded');
    return {
      url: fileUrl(req, 'trailers', file.filename),
      filename: file.filename,
      originalName: file.originalname,
      size: file.size,
      mimetype: file.mimetype,
    };
  }

  /** Upload full movie video */
  @Post('video')
  @ApiOperation({ summary: 'Upload movie video file (Admin only)' })
  @ApiConsumes('multipart/form-data')
  @ApiBody({ schema: { type: 'object', properties: { file: { type: 'string', format: 'binary' } } } })
  @UseInterceptors(
    FileInterceptor('file', {
      storage: makeStorage('videos'),
      fileFilter: videoFilter,
      limits: { fileSize: MAX_SIZE.video },
    }),
  )
  uploadVideo(@UploadedFile() file: Express.Multer.File, @Req() req: Request) {
    if (!file) throw new BadRequestException('No file uploaded');
    return {
      url: fileUrl(req, 'videos', file.filename),
      filename: file.filename,
      originalName: file.originalname,
      size: file.size,
      mimetype: file.mimetype,
    };
  }

  /** Generic image upload (for any purpose) */
  @Post('image')
  @ApiOperation({ summary: 'Upload any image (Admin only)' })
  @ApiConsumes('multipart/form-data')
  @ApiBody({ schema: { type: 'object', properties: { file: { type: 'string', format: 'binary' } } } })
  @UseInterceptors(
    FileInterceptor('file', {
      storage: makeStorage('posters'),
      fileFilter: imageFilter,
      limits: { fileSize: MAX_SIZE.image },
    }),
  )
  uploadImage(@UploadedFile() file: Express.Multer.File, @Req() req: Request) {
    if (!file) throw new BadRequestException('No file uploaded');
    return {
      url: fileUrl(req, 'posters', file.filename),
      filename: file.filename,
      originalName: file.originalname,
      size: file.size,
      mimetype: file.mimetype,
    };
  }
}
