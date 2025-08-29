import { desc } from 'drizzle-orm'

export default eventHandler(async () => {
  return await useDB().select().from(tables._project).orderBy(desc(tables._project.startDate))
})
