import { Module } from '@nestjs/common';
import { UsersService } from './users.service.js';
import { UsersController } from './users.controller.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserEntity } from './entities/user.entity.js';
import { InstructorApplicationEntity } from './entities/instructor-application.entity.js';

@Module({
  imports: [
    TypeOrmModule.forFeature([UserEntity, InstructorApplicationEntity]),
  ],
  controllers: [UsersController],
  providers: [UsersService],
  exports: [UsersService],
})
export class UsersModule {}
