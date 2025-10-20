import { Controller, Get, Headers } from '@nestjs/common';
import * as jwt from 'jsonwebtoken';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../../entities/user.entity';

@Controller('me')
export class UsersController {
  constructor(@InjectRepository(User) private userRepo: Repository<User>) {}

  @Get()
  async me(@Headers('authorization') auth: string) {
    try {
      if(!auth) return { error: 'No token' };
      const token = auth.split(' ')[1];
      const payload:any = jwt.verify(token, process.env.JWT_SECRET || 'dev');
      const user = await this.userRepo.findOne({ where: { id: payload.id }, relations: ['team', 'team.players'] });
      return user;
    } catch (err) {
      return { error: 'Invalid token' };
    }
  }
}
