import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Team } from './team.entity';

@Entity()
export class Player {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  position: string;

  @Column()
  rating: number;

  @Column({ default: false })
  onMarket: boolean;

  @Column({ type: 'float', nullable: true })
  askingPrice: number | null;

  @ManyToOne(() => Team, (team) => team.players, { onDelete: 'SET NULL' })
  @JoinColumn()
  team: Team | null;
}
