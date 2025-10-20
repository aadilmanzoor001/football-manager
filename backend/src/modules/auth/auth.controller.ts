import { Controller, Post, Body } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import * as bcrypt from 'bcrypt';
import * as jwt from 'jsonwebtoken';
import { User } from '../../entities/user.entity';
import { TeamCreationJob } from '../../entities/team-creation-job.entity';
import { Team } from '../../entities/team.entity';
import { Player } from '../../entities/player.entity';

@Controller('auth')
export class AuthController {
  constructor(
    @InjectRepository(User)
    private readonly userRepo: Repository<User>,

    @InjectRepository(TeamCreationJob)
    private readonly jobRepo: Repository<TeamCreationJob>,

    @InjectRepository(Team)
    private readonly teamRepo: Repository<Team>,

    @InjectRepository(Player)
    private readonly playerRepo: Repository<Player>,
  ) {}

  @Post()
  async auth(@Body() body: { email: string; password: string }) {
    const { email, password } = body;

    if (!email || !password) {
      return { error: 'Email and password are required' };
    }

    let user = await this.userRepo.findOne({
      where: { email },
      relations: ['team'],
    });

    if (!user) {
      // Create new user
      const hashed = await bcrypt.hash(password, 10);
      user = this.userRepo.create({ email, password: hashed });
      await this.userRepo.save(user);

      // Create a team creation job
      const job = this.jobRepo.create({
        userId: user.id,
        status: 'pending',
      });
      await this.jobRepo.save(job);

      setTimeout(async () => {
        try {
          const team = this.teamRepo.create({
            name: `Team-${user!.id}`,
            budget: 5_000_000,
            created: false,
            user: { id: user!.id } as User,
          });
          await this.teamRepo.save(team);

          const positions = [
            ...Array(3).fill('GK'),
            ...Array(6).fill('DEF'),
            ...Array(6).fill('MID'),
            ...Array(5).fill('ATT'),
          ];

          const playerEntities = this.playerRepo.create(
            positions.map((pos, index) => ({
              name: `${pos}-${Math.random().toString(36).slice(2, 7)}`,
              position: pos,
              rating: Math.floor(Math.random() * 100) + 1,
              askingPrice: Math.round((Math.random() * 5 + 0.5) * 100_000),
              onMarket: index < 5, 
              team: { id: team.id } as Team,
            })),
          );
          await this.playerRepo.save(playerEntities);

          team.created = true;
          await this.teamRepo.save(team);

          job.status = 'done';
          await this.jobRepo.save(job);

          console.log(`✅ Team created for user ${user!.id}`);
        } catch (err) {
          console.error('Team creation error:', err);
          job.status = 'failed';
          await this.jobRepo.save(job);
        }
      }, 1200);
    } else {
      const valid = await bcrypt.compare(password, user.password);
      if (!valid) return { error: 'Invalid credentials' };
    }

    const token = jwt.sign(
      { id: user.id, email: user.email },
      process.env.JWT_SECRET || 'dev',
      { expiresIn: '7d' },
    );

    return { token };
  }
}
