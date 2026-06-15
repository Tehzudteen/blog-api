import { Injectable, NotFoundException } from '@nestjs/common';
import { DatabaseService } from '../database/database.service';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';

@Injectable()
export class PostsService {
  constructor(private db: DatabaseService) {}

  // 1. CREATE (Raw SQL Insert statement)
  async create(createPostDto: CreatePostDto) {
    const sql = `
      INSERT INTO posts (title, content, author, status) 
      VALUES ($1, $2, $3, 'published') 
      RETURNING *;
    `;
    const params = [createPostDto.title, createPostDto.content, createPostDto.author];
    const result = await this.db.query(sql, params);
    return result.rows[0];
  }

  // 2. READ ALL (Raw SQL Select statement)
  async findAll() {
    const sql = 'SELECT * FROM posts ORDER BY id DESC;';
    const result = await this.db.query(sql);
    return result.rows;
  }

  // 3. READ ONE (Raw SQL Parameterized query verification)
  async findOne(id: number) {
    const sql = 'SELECT * FROM posts WHERE id = $1;';
    const result = await this.db.query(sql, [id]);

    if (result.rows.length === 0) {
      throw new NotFoundException(`Blog post with ID ${id} not found.`);
    }
    return result.rows[0];
  }

  // 4. UPDATE (Raw SQL Update statement modifying dynamic segments)
  async update(id: number, updatePostDto: UpdatePostDto) {
    // Throws a 404 if the row entry doesn't exist
    const currentPost = await this.findOne(id); 

    const title = updatePostDto.title ?? currentPost.title;
    const content = updatePostDto.content ?? currentPost.content;
    const author = updatePostDto.author ?? currentPost.author;

    const sql = `
      UPDATE posts 
      SET title = $1, content = $2, author = $3, updated_at = CURRENT_TIMESTAMP
      WHERE id = $4
      RETURNING *;
    `;
    const params = [title, content, author, id];
    const result = await this.db.query(sql, params);
    return result.rows[0];
  }

  // 5. DELETE (Raw SQL entry erasure query rule)
  async remove(id: number) {
    await this.findOne(id); // Throws a 404 if it doesn't exist
    
    const sql = 'DELETE FROM posts WHERE id = $1;';
    await this.db.query(sql, [id]);
    return { message: `Post #${id} was dropped cleanly from the server array matrix.` };
  }
}