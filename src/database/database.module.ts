import { Module, Global } from '@nestjs/common';
import { DatabaseService } from './database.service';

@Global() // Makes database client available across all controllers seamlessly
@Module({
  providers: [DatabaseService],
  exports: [DatabaseService],
})
export class DatabaseModule {}