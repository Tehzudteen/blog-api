import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { Pool } from 'pg';

@Injectable()
export class DatabaseService implements OnModuleInit, OnModuleDestroy {
  private pool!: Pool;

  onModuleInit() {
    // Initialize connection pool pointing to our active Docker database container
    this.pool = new Pool({
      user: 'postgres_admin',
      host: 'localhost',
      database: 'blog_repository',
      password: 'secure_blog_pass',
      port: 5432,
    });
  }

  // Global helper module wrapper execution utility method
  async query(text: string, params?: any[]) {
    return this.pool.query(text, params);
  }

  async onModuleDestroy() {
    await this.pool.end(); // Safely teardown open server sockets on process exit
  }
}