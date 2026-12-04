import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import type { Relation } from 'typeorm';

import { ObjetoEntity } from '../../objetos/entities/objeto.entity.js';

@Entity('historicos')
export class HistoricoEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Index('IDX_historicos_objeto_id')
  @ManyToOne(() => ObjetoEntity, {
    nullable: false,
    onDelete: 'RESTRICT',
  })
  @JoinColumn({ name: 'objeto_id' })
  objeto: Relation<ObjetoEntity>;

  @Column({ type: 'text' })
  acao: string;

  @Column({ type: 'timestamptz' })
  data: Date;

  @Column({
    type: 'text',
    nullable: true,
  })
  observacao: string | null;
}