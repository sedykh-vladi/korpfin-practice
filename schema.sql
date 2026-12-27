CREATE TABLE journal (
  event_id TEXT PRIMARY KEY NOT NULL,
  student TEXT NOT NULL,
  created_at TEXT NOT NULL,
  task TEXT NOT NULL,
  topic TEXT NOT NULL,
  variant INTEGER NOT NULL,
  action TEXT NOT NULL,
  answer TEXT NOT NULL,
  expected TEXT NOT NULL,
  result TEXT NOT NULL,
  hint INTEGER NOT NULL,
  reasoning TEXT NOT NULL,
  submitted TEXT NOT NULL,
  received_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
--> statement-breakpoint
CREATE INDEX journal_student_time ON journal (student, created_at);
