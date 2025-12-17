import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, IsObject, Matches } from 'class-validator';

export class CreateContentTypeDto {
  @ApiProperty({ example: 'blogPost', description: 'API identifier for the content type' })
  @IsString()
  @IsNotEmpty()
  @Matches(/^[a-zA-Z][a-zA-Z0-9]*$/, {
    message: 'apiKey must start with a letter and contain only alphanumeric characters',
  })
  apiKey: string;

  @ApiProperty({ example: 'Blog Post' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({
    example: {
      type: 'object',
      properties: {
        title: { type: 'string' },
        body: { type: 'string' },
        tags: { type: 'array', items: { type: 'string' } },
      },
      required: ['title'],
    },
    description: 'JSON Schema for content validation',
  })
  @IsObject()
  schema: Record<string, any>;
}
