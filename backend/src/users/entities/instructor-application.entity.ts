import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  Unique,
  JoinColumn,
  OneToOne,
  type Relation,
} from 'typeorm';
import { UserRole, UserStatus } from '../enums/user.enums.js';
import { InstructorApplicationStatus } from '../enums/instructor.enums.js';
import { UserEntity } from './user.entity.js';

@Entity({ name: 'instructor_applications' })
@Unique('instructor_applications_user_unique', ['userId'])
export class InstructorApplicationEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'user_id', type: 'uuid' })
  userId: string;

  @Column({
    name: 'password_hash',
    type: 'varchar',
    length: 255,
    select: false,
  })
  passwordHash: string;

  @Column({
    type: 'enum',
    enum: InstructorApplicationStatus,
    default: InstructorApplicationStatus.PENDING,
  })
  status: InstructorApplicationStatus;

  @Column({ type: 'text' })
  bio: string | null;

  @Column({ name: 'expertise_areas', type: 'text', array: true, default: '{}' })
  expertiseAreas: string[];

  @Column({ type: 'text', nullable: true })
  education: string | null;

  @Column({ name: 'experience_years', type: 'int', nullable: true })
  experienceYears: number | null;

  @Column({
    name: 'portfolio_url',
    type: 'varchar',
    length: 500,
    nullable: true,
  })
  portfolioUrl: string;

  @Column({
    name: 'linkedin_url',
    type: 'varchar',
    length: 500,
    nullable: true,
  })
  linkedinUrl: string;

  @Column({
    name: 'github_url',
    type: 'varchar',
    length: 500,
    nullable: true,
  })
  githubUrl: string;

  @Column({ name: 'rejection_reason', type: 'text', nullable: true })
  rejectionReason: string | null;

  @Column({ name: 'reviewed_by', type: 'uuid', nullable: true })
  reviewedBy: string | null;

  @Column({ name: 'reviewed_at', type: 'timestamp', nullable: true })
  reviewedAt: string | null;

  @CreateDateColumn({ name: 'created_at', type: 'timestamp' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at', type: 'timestamp' })
  updatedAt: Date;

  @OneToOne(() => UserEntity, (user) => user.instructorApplication)
  @JoinColumn({ name: 'user_id' })
  applicant: Relation<UserEntity>;
}
