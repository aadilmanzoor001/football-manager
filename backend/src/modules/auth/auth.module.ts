import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthController } from './auth.controller';
import { User } from '../../entities/user.entity';
import { Team } from '../../entities/team.entity';
import { Player } from '../../entities/player.entity';
import { TeamCreationJob } from '../../entities/team-creation-job.entity';

@Module({
  imports: [TypeOrmModule.forFeature([User, Team, Player, TeamCreationJob])],
  controllers: [AuthController],
})
export class AuthModule {}
