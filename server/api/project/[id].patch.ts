import { eq } from 'drizzle-orm'
import { useValidatedBody, useValidatedParams, zh } from 'h3-zod'

export default eventHandler(async (event) => {
  const { projectSchema } = useZod()
  const { id } = await useValidatedParams(event, { id: zh.intAsString })
  const { title, description, role, technologies, startDate, endDate } = await useValidatedBody(event, projectSchema)

  const todo = await useDB().update(tables._project).set({ title, description, startDate, role, technologies: technologies?.join(','), endDate }).where(
    eq(tables._project.id, id)
  ).returning().get()

  return todo
})
