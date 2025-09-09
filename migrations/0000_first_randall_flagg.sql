CREATE TABLE "ardiragukantable" (
	"id" serial PRIMARY KEY NOT NULL,
	"createTs" timestamp DEFAULT now() NOT NULL,
	"customer" text NOT NULL,
	"notapenjualan" text NOT NULL,
	"value" integer NOT NULL,
	"description" text NOT NULL
);
--> statement-breakpoint
CREATE TABLE "arkhusustable" (
	"id" serial PRIMARY KEY NOT NULL,
	"createTs" timestamp DEFAULT now() NOT NULL,
	"customer" text NOT NULL,
	"notapenjualan" text NOT NULL,
	"value" integer NOT NULL,
	"description" text NOT NULL
);
--> statement-breakpoint
CREATE TABLE "arkuranglancartable" (
	"id" serial PRIMARY KEY NOT NULL,
	"createTs" timestamp DEFAULT now() NOT NULL,
	"customer" text NOT NULL,
	"notapenjualan" text NOT NULL,
	"value" integer NOT NULL,
	"description" text NOT NULL
);
--> statement-breakpoint
CREATE TABLE "arlancartable" (
	"id" serial PRIMARY KEY NOT NULL,
	"createTs" timestamp DEFAULT now() NOT NULL,
	"customer" text NOT NULL,
	"notapenjualan" text NOT NULL,
	"value" integer NOT NULL,
	"description" text NOT NULL
);
--> statement-breakpoint
CREATE TABLE "armacettable" (
	"id" serial PRIMARY KEY NOT NULL,
	"createTs" timestamp DEFAULT now() NOT NULL,
	"customer" text NOT NULL,
	"notapenjualan" text NOT NULL,
	"value" integer NOT NULL,
	"description" text NOT NULL
);
