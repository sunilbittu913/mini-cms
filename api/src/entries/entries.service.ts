import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import Ajv from 'ajv';
import { PrismaService } from '../prisma/prisma.service';
import { ContentTypesService } from '../content-types/content-types.service';
import { CreateEntryDto } from './dto/create-entry.dto';
import { UpdateEntryDto } from './dto/update-entry.dto';

@Injectable()
export class EntriesService {
  private ajv: Ajv;

  constructor(
    private prisma: PrismaService,
    private contentTypesService: ContentTypesService,
  ) {
    this.ajv = new Ajv();
  }

  async create(createEntryDto: CreateEntryDto, tenantId: string) {
    // Get content type and validate data against schema
    const contentType = await this.contentTypesService.findByApiKey(
      createEntryDto.contentTypeKey,
      tenantId,
    );

    // Validate data against schema
    const validate = this.ajv.compile(contentType.schema as object);
    const valid = validate(createEntryDto.data);

    if (!valid) {
      throw new BadRequestException({
        message: 'Data validation failed',
        errors: validate.errors,
      });
    }

    return this.prisma.entry.create({
      data: {
        contentTypeId: contentType.id,
        data: createEntryDto.data,
        published: createEntryDto.published ?? false,
        tenantId,
      },
      include: {
        contentType: {
          select: {
            apiKey: true,
            name: true,
          },
        },
      },
    });
  }

  async findAll(tenantId: string, contentTypeKey?: string, publishedOnly = true) {
    const where: any = { tenantId };

    if (contentTypeKey) {
      const contentType = await this.contentTypesService.findByApiKey(
        contentTypeKey,
        tenantId,
      );
      where.contentTypeId = contentType.id;
    }

    if (publishedOnly) {
      where.published = true;
    }

    return this.prisma.entry.findMany({
      where,
      include: {
        contentType: {
          select: {
            apiKey: true,
            name: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: string, tenantId: string) {
    const entry = await this.prisma.entry.findFirst({
      where: { id, tenantId },
      include: {
        contentType: {
          select: {
            apiKey: true,
            name: true,
            schema: true,
          },
        },
      },
    });

    if (!entry) {
      throw new NotFoundException('Entry not found');
    }

    return entry;
  }

  async update(id: string, updateEntryDto: UpdateEntryDto, tenantId: string) {
    const entry = await this.findOne(id, tenantId);

    // If data is being updated, validate against schema
    if (updateEntryDto.data) {
      const validate = this.ajv.compile(entry.contentType.schema as object);
      const valid = validate(updateEntryDto.data);

      if (!valid) {
        throw new BadRequestException({
          message: 'Data validation failed',
          errors: validate.errors,
        });
      }
    }

    return this.prisma.entry.update({
      where: { id },
      data: {
        ...updateEntryDto,
        rev: { increment: 1 },
      },
      include: {
        contentType: {
          select: {
            apiKey: true,
            name: true,
          },
        },
      },
    });
  }

  async remove(id: string, tenantId: string) {
    await this.findOne(id, tenantId);

    return this.prisma.entry.delete({
      where: { id },
    });
  }
}
