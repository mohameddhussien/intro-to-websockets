import { index, integer, sqliteTable, text } from 'drizzle-orm/sqlite-core'

const _project = sqliteTable("project", {
  id: integer().primaryKey(),
  title: text().notNull(),
  description: text().notNull(),
  role: text(),
  technologies: text(),
  startDate: text().notNull(),
  endDate: text(),
  createdAt: text().notNull().default(new Date().toISOString())
}, (table) => [
  index("title_idx").on(table.title),
  index("start_date_idx").on(table.startDate)
])

const _link = sqliteTable("link", {
  id: integer().primaryKey(),
  projectId: integer().references(() => _project.id, { onDelete: 'cascade' }),
  type: text({ enum: ['Live Demo', 'GitHub', 'Case Study'] }).$type<"Live Demo" | "GitHub" | "Case Study">().default('Live Demo'),
  url: text().notNull(),
}, (table) => [index("link_url_idx").on(table.url)])

export { _link, _project }

