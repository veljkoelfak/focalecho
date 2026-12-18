import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, OneToMany,} from 'typeorm';
import { Submission } from './submission.entity';

export enum ChallengeDifficulty {
  BEGINNER = 'BEGINNER',
  INTERMEDIATE = 'INTERMEDIATE',
  PRO = 'PRO',
}

@Entity('challenges')
export class Challenge {

    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({ name: 'challenge_name' })
    name: string;

    @Column({ name: 'challenge_description', type: 'text' })
    description: string;

    @Column({name: 'criteria', type: 'jsonb', default: []})
    criteria: string[];

    @Column({ name: 'challenge_difficulty', type: 'enum', enum: ChallengeDifficulty, default: ChallengeDifficulty.BEGINNER })
    difficulty: ChallengeDifficulty;

    @Column({ name: "xp_reward", type: 'int', default: 50 })
    xpReward: number;

    @Column({ name: 'is_active', type: 'boolean', default: true })
    isActive: boolean;

    @Column({ name: 'start_date', type: 'timestamp', nullable: true })
    startDate: Date | null;

    @Column({ name: 'end_date', type: 'timestamp', nullable: true })
    endDate: Date | null;

    @OneToMany(() => Submission, (submission) => submission.challenge)
    submissions: Submission[];
}