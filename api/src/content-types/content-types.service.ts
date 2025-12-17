import { Injectable, ConflictException, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateContentTypeDto } from './dto/create-content-type.dto';
import { UpdateContentTypeDto } from './dto/update-content-type.dto';

@Injectable()
export class ContentTypesService {
  constructor(private prisma: PrismaService) {}

  async create(createContentTypeDto: CreateContentTypeDto, tenantId: string) {
    // Check if apiKey already exists for this tenant
    const existingContentType = await this.prisma.contentType.findUnique({
      where: {
        tenantId_apiKey: {
          tenantId,
          apiKey: createContentTypeDto.apiKey,
        },
      },
    });

    if (existingContentType) {
      throw new ConflictException('Content type with this apiKey already exists');
    }

    return this.prisma.contentType.create({
      data: {
        ...createContentTypeDto,
        tenantId,
      },
    });
  }

  async findAll(tenantId: string) {
    return this.prisma.contentType.findMany({
      where: { tenantId },
      include: {
        _count: {
          select: { entries: true },
        },
      },
    });
  }

  async findOne(id: string, tenantId: string) {
    const contentType = await this.prisma.contentType.findFirst({
      where: { id, tenantId },
      include: {
        _count: {
          select: { entries: true },
        },
      },
    });

    if (!contentType) {
      throw new NotFoundException('Content type not found');
    }

    return contentType;
  }

  async findByApiKey(apiKey: string, tenantId: string) {
    const contentType = await this.prisma.contentType.findUnique({
      where: {
        tenantId_apiKey: {
          tenantId,
          apiKey,
        },
      },
    });

    if (!contentType) {
      throw new NotFoundException('Content type not found');
    }

    return contentType;
  }

  async update(id: string, updateContentTypeDto: UpdateContentTypeDto, tenantId: string) {
    await this.findOne(id, tenantId);

    return this.prisma.contentType.update({
      where: { id },
      data: updateContentTypeDto,
    });
  }

  async remove(id: string, tenantId: string) {
    await this.findOne(id, tenantId);

    return this.prisma.contentType.delete({
      where: { id },
    });
  }
}
