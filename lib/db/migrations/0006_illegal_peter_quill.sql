ALTER TABLE "User" ADD COLUMN "reset_otp" varchar(4);--> statement-breakpoint
ALTER TABLE "User" ADD COLUMN "otp_expires_at" timestamp;