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

@Entity('comprovantes')
export class ComprovanteEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Index('IDX_comprovantes_objeto_id')
  @ManyToOne(() => ObjetoEntity, {
    nullable: false,
    onDelete: 'RESTRICT',
  })
  @JoinColumn({ name: 'objeto_id' })
  objeto: Relation<ObjetoEntity>;

  @Column({ type: 'text' })
  descricao: string;

  @Column({ type: 'timestamptz' })
  dataRegistro: Date;
}