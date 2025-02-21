import type { InferSelectModel } from "drizzle-orm";
import {
  boolean,
  foreignKey,
  json,
  pgTable,
  primaryKey,
  text,
  timestamp,
  uuid,
  varchar,
} from "drizzle-orm/pg-core";

export const user = pgTable("User", {
  id: uuid("id").primaryKey().notNull().defaultRandom(),
  email: varchar("email", { length: 64 }).notNull(),
  password: varchar("password", { length: 64 }),
});

export type User = InferSelectModel<typeof user>;

export const chat = pgTable("Chat", {
  id: uuid("id").primaryKey().notNull().defaultRandom(),
  createdAt: timestamp("createdAt").notNull(),
  updatedAt: timestamp("updatedAt"),
  title: text("title").notNull(),
  userId: uuid("userId")
    .notNull()
    .references(() => user.id),
  visibility: varchar("visibility", { enum: ["public", "private"] })
    .notNull()
    .default("private"),
});

export type Chat = InferSelectModel<typeof chat>;

export const message = pgTable("Message", {
  id: uuid("id").primaryKey().notNull().defaultRandom(),
  chatId: uuid("chatId")
    .notNull()
    .references(() => chat.id),
  role: varchar("role").notNull(),
  content: json("content").notNull(),
  createdAt: timestamp("createdAt").notNull(),
});

export type Message = InferSelectModel<typeof message>;

export const vote = pgTable(
  "Vote",
  {
    chatId: uuid("chatId")
      .notNull()
      .references(() => chat.id),
    messageId: uuid("messageId")
      .notNull()
      .references(() => message.id),
    isUpvoted: boolean("isUpvoted").notNull(),
  },
  (table) => {
    return {
      pk: primaryKey({ columns: [table.chatId, table.messageId] }),
    };
  }
);

export type Vote = InferSelectModel<typeof vote>;

export const document = pgTable(
  "Document",
  {
    id: uuid("id").notNull().defaultRandom(),
    createdAt: timestamp("createdAt").notNull(),
    title: text("title").notNull(),
    content: text("content"),
    kind: varchar("text", { enum: ["text", "code", "image", "sheet"] })
      .notNull()
      .default("text"),
    userId: uuid("userId")
      .notNull()
      .references(() => user.id),
  },
  (table) => {
    return {
      pk: primaryKey({ columns: [table.id, table.createdAt] }),
    };
  }
);

export type Document = InferSelectModel<typeof document>;

export const suggestion = pgTable(
  "Suggestion",
  {
    id: uuid("id").notNull().defaultRandom(),
    documentId: uuid("documentId").notNull(),
    documentCreatedAt: timestamp("documentCreatedAt").notNull(),
    originalText: text("originalText").notNull(),
    suggestedText: text("suggestedText").notNull(),
    description: text("description"),
    isResolved: boolean("isResolved").notNull().default(false),
    userId: uuid("userId")
      .notNull()
      .references(() => user.id),
    createdAt: timestamp("createdAt").notNull(),
  },
  (table) => ({
    pk: primaryKey({ columns: [table.id] }),
    documentRef: foreignKey({
      columns: [table.documentId, table.documentCreatedAt],
      foreignColumns: [document.id, document.createdAt],
    }),
  })
);

export type Suggestion = InferSelectModel<typeof suggestion>;

export const setting = pgTable(
  "Setting",
  {
    id: uuid("id").notNull().defaultRandom(),
    createdAt: timestamp("createdAt").notNull(),
    darkMode: boolean("darkMode").notNull().default(false),
    tone: varchar("tone", {
      enum: [
        "formal",
        "informal",
        "optimistic",
        "friendly",
        "curious",
        "assertive",
        "surprised",
        "co-operative",
      ],
    })
      .notNull()
      .default("formal"),
    length: varchar("length", {
      enum: ["auto", "short", "medium", "long"],
    })
      .notNull()
      .default("auto"),
    technique: varchar("technique", {
      enum: [
        "none",
        "pas-copywriting",
        "perfect-webinar-formula-by-russel-bronson",
        "pastor-framework",
        "aida-copywriting",
        "5-basic-objections-framework",
      ],
    })
      .notNull()
      .default("none"),
    userId: uuid("userId")
      .notNull()
      .references(() => user.id),
  },
  (table) => {
    return {
      pk: primaryKey({ columns: [table.id, table.createdAt] }),
    };
  }
);

export enum ToneEnum {
  FORMAL = "formal",
  INFORMAL = "informal",
  OPTIMISTIC = "optimistic",
  FRIENDLY = "friendly",
  CURIOUS = "curious",
  ASSERTIVE = "assertive",
  SURPRISED = "surprised",
  COOPERATIVE = "co-operative",
}

export enum LengthSettingEnum {
  AUTO = "auto",
  SHORT = "short",
  MEDIUM = "medium",
  LONG = "long",
}

export enum TechniqueEnum {
  NONE = "none",
  PAS_COPYWRITING = "pas-copywriting",
  PERFECT_WEBINAR_FORMULA_BY_RUSSEL_BRONSON = "perfect-webinar-formula-by-russel-bronson",
  PASTOR_FRAMEWORK = "pastor-framework",
  AIDA_COPYWRITING = "aida-copywriting",
  FIVE_BASIC_OBJECTIONS_FRAMEWORK = "5-basic-objections-framework",
}

export type Setting = InferSelectModel<typeof setting>;
