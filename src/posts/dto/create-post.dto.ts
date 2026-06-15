import { ApiProperty } from '@nestjs/swagger';

export class CreatePostDto {
  @ApiProperty({ example: 'Learning Raw SQL', description: 'The title of the blog post' })
  title: string;

  @ApiProperty({ example: 'Writing SQL queries manually is super fun!', description: 'The core content of the blog' })
  content: string;

  @ApiProperty({ example: 'Phubet K.', description: 'The author name' })
  author: string;
}