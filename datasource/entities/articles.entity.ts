import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Categories } from './categories.entity';

@Entity()
export class Articles {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  title: string;

  @Column()
  description?: string;

  @Column({
    name: 'cover_image',
  })
  coverImage?: string;

  @Column({
    name: 'category_id',
  })
  categoryId: string;

  @Column({
    name: 'created_at',
    type: 'timestamptz',
    default: () => 'NOW()',
  })
  createdAt?: Date;

  @Column({
    name: 'updated_at',
    type: 'timestamptz',
    default: () => 'NOW()',
  })
  updatedAt?: string;

  @ManyToOne(() => Categories, (category) => category)
  @JoinColumn({ name: 'category_id' })
  category: Categories;
}
