import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, OneToMany, OneToOne, JoinColumn, } from 'typeorm';

import { User } from './user.entity';
import { Critique } from './critique.entity';
import { Submission } from './submission.entity';

export interface ExifData {
  camera?: string;
  lens?: string;
  aperture?: string;
  shutterSpeed?: string;
  iso?: number;
  focalLength?: string;
}

@Entity('photos')
export class Photo {

    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({name: 'title'})
    title: string;

    @Column({name: 'photo_url'})
    photoUrl: string;

    @Column({name: "exif_data", type: 'jsonb', nullable: true})
    exifData: ExifData;

    @Column({name: 'description', type: 'text', nullable: true})
    description: string;

    @Column({name: 'is_public', type: 'boolean', default: true})
    isPublic: boolean;

    @CreateDateColumn()
    createdAt: Date;

    @ManyToOne(() => User, (user) => user.photos, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'userId' })
    user: User;

    @Column({name: 'userId'})
    userId: string;

    @ManyToOne(() => Photo, (photo) => photo.revisions, { nullable: true, onDelete: 'SET NULL' })
    @JoinColumn({ name: 'parentPhotoId' })
    parentPhoto: Photo | null;

    @Column({ nullable: true })
    parentPhotoId: string | null;

    @OneToMany(() => Photo, (photo) => photo.parentPhoto)
    revisions: Photo[];

    @OneToOne(() => Critique, (critique) => critique.photo)
    critique: Critique;

    @OneToMany(() => Submission, (submission) => submission.photo)
    submissions: Submission[];

}