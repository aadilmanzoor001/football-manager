import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { config } from 'dotenv';
config();
import { ormConfig } from './config/ormconfig';
import { User } from './entities/user.entity';
import { Team } from './entities/team.entity';
import { Player } from './entities/player.entity';
import { TransferHistory } from './entities/transfer-history.entity';
import { TeamCreationJob } from './entities/team-creation-job.entity';
import { AuthModule } from './modules/auth/auth.module';
import { MarketModule } from './modules/market/market.module';
import { UsersModule } from './modules/users/users.module';

@Module({
  imports: [
    TypeOrmModule.forRoot(ormConfig),
    TypeOrmModule.forFeature([User, Team, Player, TransferHistory, TeamCreationJob]),
    AuthModule,
    MarketModule,
    UsersModule,
  ],
})
export class AppModule {}
