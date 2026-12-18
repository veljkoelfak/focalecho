import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, JoinColumn, OneToMany, } from 'typeorm';
import { Challenge } from './challenge.entity';
import { User } from './user.entity';
import { Photo } from './photo.entity';
import { Vote } from './vote.entity';

export enum SubmissionStatus {
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED',
}

export interface CriteriaResult {
  rule: string;
  passed: boolean;
  reason: string;
}


@Entity('submissions')
export class Submission {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({ name: 'submission_status', type: 'enum', enum: SubmissionStatus})
    status: SubmissionStatus;

    @Column({name: "challenge_score", type: 'numeric', precision: 4, scale: 2})
    challengeScore: number;

    @Column({name: "criteria_results", type: 'jsonb', default: []})
    criteriaResults: CriteriaResult[];

    @Column({name: 'feedback', type: 'text'})
    feedback: string;

    @Column({name: "community_votes", type: 'int', default: 0})
    communityVotes: number;

    @CreateDateColumn()
    submittedAt: Date;

    @ManyToOne(() => Challenge, (challenge) => challenge.submissions, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'challengeId' })
    challenge: Challenge;

    @Column()
    challengeId: string;

    @ManyToOne(() => User, (user) => user.submissions, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'userId' })
    user: User;

    @Column()
    userId: string;

    @ManyToOne(() => Photo, (photo) => photo.submissions, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'photoId' })
    photo: Photo;

    @Column({ name: 'photoId' })
    photoId: string;

    @OneToMany(() => Vote, (vote) => vote.submission)
    votes: Vote[];

}
