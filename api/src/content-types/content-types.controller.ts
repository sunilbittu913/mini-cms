import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { ContentTypesService } from './content-types.service';
import { CreateContentTypeDto } from './dto/create-content-type.dto';
import { UpdateContentTypeDto } from './dto/update-content-type.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';

@ApiTags('content-types')
@Controller('content-types')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class ContentTypesController {
  constructor(private readonly contentTypesService: ContentTypesService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new content type' })
  @ApiResponse({ status: 201, description: 'Content type created successfully' })
  @ApiResponse({ status: 409, description: 'Content type with this apiKey already exists' })
  create(
    @Body() createContentTypeDto: CreateContentTypeDto,
    @CurrentUser('tenantId') tenantId: string,
  ) {
    return this.contentTypesService.create(createContentTypeDto, tenantId);
  }

  @Get()
  @ApiOperation({ summary: 'Get all content types for the current tenant' })
  @ApiResponse({ status: 200, description: 'List of content types' })
  findAll(@CurrentUser('tenantId') tenantId: string) {
    return this.contentTypesService.findAll(tenantId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a content type by ID' })
  @ApiResponse({ status: 200, description: 'Content type found' })
  @ApiResponse({ status: 404, description: 'Content type not found' })
  findOne(@Param('id') id: string, @CurrentUser('tenantId') tenantId: string) {
    return this.contentTypesService.findOne(id, tenantId);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a content type' })
  @ApiResponse({ status: 200, description: 'Content type updated successfully' })
  @ApiResponse({ status: 404, description: 'Content type not found' })
  update(
    @Param('id') id: string,
    @Body() updateContentTypeDto: UpdateContentTypeDto,
    @CurrentUser('tenantId') tenantId: string,
  ) {
    return this.contentTypesService.update(id, updateContentTypeDto, tenantId);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a content type' })
  @ApiResponse({ status: 200, description: 'Content type deleted successfully' })
  @ApiResponse({ status: 404, description: 'Content type not found' })
  remove(@Param('id') id: string, @CurrentUser('tenantId') tenantId: string) {
    return this.contentTypesService.remove(id, tenantId);
  }
}
