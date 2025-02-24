CREATE TABLE IF NOT EXISTS "Setting" (
	"id" uuid DEFAULT gen_random_uuid() NOT NULL,
	"createdAt" timestamp NOT NULL,
	"darkMode" boolean DEFAULT false NOT NULL,
	"tone" varchar DEFAULT 'formal' NOT NULL,
	"length" varchar DEFAULT 'auto' NOT NULL,
	"technique" varchar DEFAULT 'none' NOT NULL,
	"userId" uuid NOT NULL,
	CONSTRAINT "Setting_id_createdAt_pk" PRIMARY KEY("id","createdAt")
);
--> statement-breakpoint
DO $$ BEGIN
    IF NOT EXISTS (
        SELECT 1
        FROM information_schema.columns
        WHERE table_name='Chat' AND column_name='updatedAt'
    ) THEN
        ALTER TABLE "Chat" ADD COLUMN "updatedAt" timestamp;
    END IF;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "Setting" ADD CONSTRAINT "Setting_userId_User_id_fk" FOREIGN KEY ("userId") REFERENCES "public"."User"("id") ON DELETE no action ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
