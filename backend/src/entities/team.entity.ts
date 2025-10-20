import { Entity, PrimaryGeneratedColumn, Column, OneToOne, OneToMany, JoinColumn, CreateDateColumn } from 'typeorm';
import { User } from './user.entity';
import { Player } from './player.entity';

@Entity({ name: 'teams' })
export class Team {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column({ type: 'float', default: 5000000 })
  budget: number;

  @OneToOne(() => User, user => user.team, { onDelete: 'CASCADE' })
  @JoinColumn()
  user: User;

  @OneToMany(() => Player, player => player.team)
  players: Player[];

  @Column({ default: false })
  created: boolean;

  @CreateDateColumn()
  createdAt: Date;
}
