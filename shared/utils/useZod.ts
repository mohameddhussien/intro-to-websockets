import z from "zod"
const abc123 = z.string().regex(/^[a-zA-Z0-9]+$/)

const project = z.object({
	title: z.string().min(3).max(100).trim(),
	description: z.string().min(10).max(2000).trim(),
	role: z.string().min(2).max(100).trim().optional(),
	technologies: z.array(abc123.min(1).max(50)).min(1).max(20).optional(),
	startDate: z.date(),
	endDate: z.date().optional(),
}).refine((data) => data.endDate && data.endDate >= data.startDate, {
	message: "End date must be after start date",
	path: ["endDate"]
})

const useZod = () => ({ projectSchema: project })
export { useZod }

