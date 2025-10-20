import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity()
export class TransferHistory {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  playerId: number;

  @Column()
  buyerTeamId: number;

  @Column({ type: 'int', nullable: true })
  sellerTeamId: number | null;

  @Column({ type: 'float' })
  price: number;

  @CreateDateColumn()
  createdAt: Date;
}
