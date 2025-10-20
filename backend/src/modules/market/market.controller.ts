import { Controller, Get, Post, Body, Query } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Player } from '../../entities/player.entity';
import { Team } from '../../entities/team.entity';
import { TransferHistory } from '../../entities/transfer-history.entity';

@Controller('market')
export class MarketController {
  constructor(
    @InjectRepository(Player)
    private readonly playerRepo: Repository<Player>,

    @InjectRepository(Team)
    private readonly teamRepo: Repository<Team>,

    @InjectRepository(TransferHistory)
    private readonly transferRepo: Repository<TransferHistory>,
  ) {}

  // GET players with filters
   @Get('players')
    async getMarketPlayers(
      @Query('teamName') teamName?: string,
      @Query('name') name?: string,
      @Query('position') position?: string,
      @Query('minPrice') minPrice?: string,
      @Query('maxPrice') maxPrice?: string,
    ) {
      const qb = this.playerRepo.createQueryBuilder('player')
        .leftJoinAndSelect('player.team', 'team')
        .where('player.onMarket = :onMarket', { onMarket: true });

      if (teamName) qb.andWhere('team.name ILIKE :teamName', { teamName: `%${teamName}%` });
      if (name) qb.andWhere('player.name ILIKE :name', { name: `%${name}%` });
      if (position) qb.andWhere('player.position = :position', { position });
      if (minPrice) qb.andWhere('player.askingPrice >= :minPrice', { minPrice: Number(minPrice) });
      if (maxPrice) qb.andWhere('player.askingPrice <= :maxPrice', { maxPrice: Number(maxPrice) });

      const players = await qb.getMany();
      return players;
    }


  // Buy player
  @Post('buy')
async buyPlayer(@Body() body: { playerId: number; buyerTeamId: number }) {
  const { playerId, buyerTeamId } = body;

  const player = await this.playerRepo.findOne({
    where: { id: playerId },
    relations: ['team'],
  });
  if (!player) return { error: 'Player not found' };
  if (player.askingPrice === null) return { error: 'Player asking price is not set' };

  const buyerTeam = await this.teamRepo.findOne({ 
    where: { id: buyerTeamId },
    relations: ['players'],
  });
  if (!buyerTeam) return { error: 'Buyer team not found' };

  if (buyerTeam.budget < player.askingPrice) return { error: 'Insufficient budget' };

  // TEAM SIZE VALIDATION
  if (buyerTeam.players.length >= 25) return { error: 'Cannot have more than 25 players in your team' };

  const sellerTeam = player.team;

  // Deduct budget at 95% of asking price
  const priceToPay = Math.round(player.askingPrice * 0.95);
  buyerTeam.budget -= priceToPay;
  player.team = buyerTeam;
  player.onMarket = false;

  await this.teamRepo.save(buyerTeam);
  await this.playerRepo.save(player);

  if (sellerTeam) {
    sellerTeam.budget += priceToPay;
    await this.teamRepo.save(sellerTeam);
  }

  const transfer = this.transferRepo.create({
    playerId: player.id,
    buyerTeamId: buyerTeam.id,
    sellerTeamId: sellerTeam?.id || null,
    price: priceToPay,
  });
  await this.transferRepo.save(transfer);

  return { success: true, player, buyerTeam };
}

}
