import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, OneToMany } from 'typeorm';
import { Photo } from './photo.entity';
import { Submission } from './submission.entity';
import { Vote } from './vote.entity';

export enum UserRole {
  USER = 'USER',
  MODERATOR = 'MODERATOR',
  ADMIN = 'ADMIN',
}

@Entity('users')
export class User {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({ name: 'user_name', unique: true })
    username: string;

    @Column({ name: 'user_email', unique: true })
    email: string;

    @Column({ name: 'pasword_hash' })
    passwordHash: string;

    @Column({ name: 'user_role', type: 'enum', enum: UserRole, default: UserRole.USER })
    role: UserRole;

    @Column({ name: "xp_points", type: 'int', default: 0 })
    xpPoints: number;

    @CreateDateColumn({ name: 'created_at' })
    createdAt: Date;

    @OneToMany(() => Photo, (photo) => photo.user)
    photos: Photo[];

    @OneToMany(() => Submission, (submission) => submission.user)
    submissions: Submission[];

    @OneToMany(() => Vote, (vote) => vote.user)
    votes: Vote[];
}