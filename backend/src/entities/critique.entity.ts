import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, OneToOne, JoinColumn, } from 'typeorm';
import { Photo } from './photo.entity';

@Entity('critiques')
export class Critique {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({name: 'overall_score', type: 'numeric', precision: 4, scale: 2})
    overallScore: number;

    @Column({name: 'composition_score', type: 'numeric', precision: 4, scale: 2})
    compositionScore: number;

    @Column({name: 'lighting_score', type: 'numeric', precision: 4, scale: 2})
    lightingScore: number;

    @Column({name: 'color_score', type: 'numeric', precision: 4, scale: 2})
    colorScore: number;

    @Column({name: 'sharpness_score', type: 'numeric', precision: 4, scale: 2})
    sharpnessScore: number;

    @Column({name: 'strengths', type: 'jsonb', default: []})
    strengths: string[];

    @Column({name: 'improvements', type: 'jsonb', default: []})
    improvements: string[];

    @Column({name: 'editDeltaSummary', type: 'text', nullable: true})
    editDeltaSummary: string | null;

    @CreateDateColumn()
    analyzedAt: Date;

    @OneToOne(() => Photo, (photo) => photo.critique, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'photoId' })
    photo: Photo;

    @Column({ name: "photoId", unique: true })
    photoId: string;
}