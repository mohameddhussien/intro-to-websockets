import { useValidatedBody } from 'h3-zod'

export default eventHandler(async (event) => {
  const { projectSchema } = useZod()
  const { title, description, role, technologies, startDate, endDate } = await useValidatedBody(event, projectSchema)
  
  return await useDB().insert(tables._project).values({ title, description, startDate, role, technologies: technologies?.join(','), endDate }).returning().get()
})
