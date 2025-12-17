import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Delete,
  UseGuards,
  Query,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth, ApiQuery } from '@nestjs/swagger';
import { AssetsService } from './assets.service';
import { ConfirmAssetDto } from './dto/confirm-asset.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';

@ApiTags('assets')
@Controller('assets')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class AssetsController {
  constructor(private readonly assetsService: AssetsService) {}

  @Post('upload-url')
  @ApiOperation({ summary: 'Get a presigned URL for uploading an asset' })
  @ApiQuery({ name: 'filename', required: true })
  @ApiQuery({ name: 'mime', required: true })
  @ApiResponse({ status: 200, description: 'Presigned URL generated' })
  getUploadUrl(
    @Query('filename') filename: string,
    @Query('mime') mime: string,
    @CurrentUser('tenantId') tenantId: string,
  ) {
    return this.assetsService.getUploadUrl(filename, mime, tenantId);
  }

  @Post('confirm')
  @ApiOperation({ summary: 'Confirm an asset upload and save metadata' })
  @ApiResponse({ status: 201, description: 'Asset confirmed and saved' })
  confirmUpload(
    @Body() confirmAssetDto: ConfirmAssetDto,
    @CurrentUser('tenantId') tenantId: string,
  ) {
    return this.assetsService.confirmUpload(confirmAssetDto, tenantId);
  }

  @Get()
  @ApiOperation({ summary: 'Get all assets for the current tenant' })
  @ApiResponse({ status: 200, description: 'List of assets' })
  findAll(@CurrentUser('tenantId') tenantId: string) {
    return this.assetsService.findAll(tenantId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get an asset by ID' })
  @ApiResponse({ status: 200, description: 'Asset found' })
  @ApiResponse({ status: 404, description: 'Asset not found' })
  findOne(@Param('id') id: string, @CurrentUser('tenantId') tenantId: string) {
    return this.assetsService.findOne(id, tenantId);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete an asset' })
  @ApiResponse({ status: 200, description: 'Asset deleted successfully' })
  @ApiResponse({ status: 404, description: 'Asset not found' })
  remove(@Param('id') id: string, @CurrentUser('tenantId') tenantId: string) {
    return this.assetsService.remove(id, tenantId);
  }
}
