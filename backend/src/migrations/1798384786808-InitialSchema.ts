import { MigrationInterface, QueryRunner } from "typeorm";

export class InitialSchema1798384786808 implements MigrationInterface {
    name = 'InitialSchema1798384786808'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TYPE "public"."users_role_enum" AS ENUM('super_admin', 'instructor', 'student')`);
        await queryRunner.query(`CREATE TYPE "public"."users_status_enum" AS ENUM('active', 'pending', 'suspended', 'banned')`);
        await queryRunner.query(`CREATE TABLE "users" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "name" character varying(100) NOT NULL, "email" character varying(255) NOT NULL, "password_hash" character varying(255), "role" "public"."users_role_enum" NOT NULL DEFAULT 'student', "status" "public"."users_status_enum" NOT NULL DEFAULT 'pending', "profile_picture_url" character varying(500), "phone" character varying(20), "date_of_birth" date, "google_id" character varying(500), "email_verified" boolean NOT NULL DEFAULT false, "last_login" TIMESTAMP, "last_learning_date" date, "current_streak" integer NOT NULL DEFAULT '0', "created_at" TIMESTAMP NOT NULL DEFAULT now(), "updated_at" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "UQ_97672ac88f789774dd47f7c8be3" UNIQUE ("email"), CONSTRAINT "UQ_0bd5012aeb82628e07f6a1be53b" UNIQUE ("google_id"), CONSTRAINT "PK_a3ffb1c0c8416b9fc6f907b7433" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TYPE "public"."instructor_applications_status_enum" AS ENUM('pending', 'approved', 'rejected')`);
        await queryRunner.query(`CREATE TABLE "instructor_applications" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "user_id" uuid NOT NULL, "password_hash" character varying(255) NOT NULL, "status" "public"."instructor_applications_status_enum" NOT NULL DEFAULT 'pending', "bio" text NOT NULL, "expertise_areas" text array NOT NULL DEFAULT '{}', "education" text, "experience_years" integer, "portfolio_url" character varying(500), "linkedin_url" character varying(500), "github_url" character varying(500), "rejection_reason" text, "reviewed_by" uuid, "reviewed_at" TIMESTAMP, "created_at" TIMESTAMP NOT NULL DEFAULT now(), "updated_at" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "instructor_applications_user_unique" UNIQUE ("user_id"), CONSTRAINT "REL_f4d8ae0035c1e506c1475c77e4" UNIQUE ("user_id"), CONSTRAINT "PK_b64d531e1e4be2c9b176d95bc5c" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "instructor_applications" ADD CONSTRAINT "FK_f4d8ae0035c1e506c1475c77e4a" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "instructor_applications" DROP CONSTRAINT "FK_f4d8ae0035c1e506c1475c77e4a"`);
        await queryRunner.query(`DROP TABLE "instructor_applications"`);
        await queryRunner.query(`DROP TYPE "public"."instructor_applications_status_enum"`);
        await queryRunner.query(`DROP TABLE "users"`);
        await queryRunner.query(`DROP TYPE "public"."users_status_enum"`);
        await queryRunner.query(`DROP TYPE "public"."users_role_enum"`);
    }

}
