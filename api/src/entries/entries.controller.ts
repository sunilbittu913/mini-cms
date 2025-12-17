import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  Query,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth, ApiQuery } from '@nestjs/swagger';
import { EntriesService } from './entries.service';
import { CreateEntryDto } from './dto/create-entry.dto';
import { UpdateEntryDto } from './dto/update-entry.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';

@ApiTags('entries')
@Controller('entries')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class EntriesController {
  constructor(private readonly entriesService: EntriesService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new entry' })
  @ApiResponse({ status: 201, description: 'Entry created successfully' })
  @ApiResponse({ status: 400, description: 'Data validation failed' })
  create(
    @Body() createEntryDto: CreateEntryDto,
    @CurrentUser('tenantId') tenantId: string,
  ) {
    return this.entriesService.create(createEntryDto, tenantId);
  }

  @Get()
  @ApiOperation({ summary: 'Get all entries for the current tenant' })
  @ApiQuery({ name: 'contentTypeKey', required: false, description: 'Filter by content type' })
  @ApiQuery({ name: 'all', required: false, description: 'Include unpublished entries' })
  @ApiResponse({ status: 200, description: 'List of entries' })
  findAll(
    @CurrentUser('tenantId') tenantId: string,
    @Query('contentTypeKey') contentTypeKey?: string,
    @Query('all') all?: string,
  ) {
    const publishedOnly = all !== 'true';
    return this.entriesService.findAll(tenantId, contentTypeKey, publishedOnly);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get an entry by ID' })
  @ApiResponse({ status: 200, description: 'Entry found' })
  @ApiResponse({ status: 404, description: 'Entry not found' })
  findOne(@Param('id') id: string, @CurrentUser('tenantId') tenantId: string) {
    return this.entriesService.findOne(id, tenantId);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update an entry' })
  @ApiResponse({ status: 200, description: 'Entry updated successfully' })
  @ApiResponse({ status: 404, description: 'Entry not found' })
  update(
    @Param('id') id: string,
    @Body() updateEntryDto: UpdateEntryDto,
    @CurrentUser('tenantId') tenantId: string,
  ) {
    return this.entriesService.update(id, updateEntryDto, tenantId);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete an entry' })
  @ApiResponse({ status: 200, description: 'Entry deleted successfully' })
  @ApiResponse({ status: 404, description: 'Entry not found' })
  remove(@Param('id') id: string, @CurrentUser('tenantId') tenantId: string) {
    return this.entriesService.remove(id, tenantId);
  }
}
