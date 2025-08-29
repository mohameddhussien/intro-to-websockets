import { eq } from 'drizzle-orm'
import { useValidatedParams, zh } from 'h3-zod'

export default eventHandler(async (event) => {
  const { id } = await useValidatedParams(event, { id: zh.intAsString })

  return await useDB().delete(tables._project).where(eq(tables._project.id, id)).returning().get()
})
