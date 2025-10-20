import { Module } from '@nestjs/common';
import { UsersController } from './users.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from '../../entities/user.entity';
import { Team } from '../../entities/team.entity';
import { Player } from '../../entities/player.entity';

@Module({
  imports: [TypeOrmModule.forFeature([User, Team, Player])],
  controllers: [UsersController],
})
export class UsersModule {}
