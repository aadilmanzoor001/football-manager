import { Module } from '@nestjs/common';
import { MarketController } from './market.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Player } from '../../entities/player.entity';
import { Team } from '../../entities/team.entity';
import { TransferHistory } from '../../entities/transfer-history.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Player, Team, TransferHistory])],
  controllers: [MarketController],
})
export class MarketModule {}
