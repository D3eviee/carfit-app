'use server'
import prisma from "@/lib/db"
import { businessAuth } from "@/lib/auth"
import { addServiceSchema, categoryNameSchema } from "@/lib/schema"

const UNAUTHORIZED = "Brak autoryzacji. Zaloguj się"
const INVALID = "Sprawdź poprawność danych"
const CATEGORY_NOT_FOUND = "Nie znaleziono kategorii"
const SERVICE_NOT_FOUND = "Nie znaleziono usługi"

type ActionResult = { success: boolean; message: string }

const isId = (value: unknown): value is string => typeof value === "string" && value.length > 0 && value.length <= 64

// DASHBOARD/SERVICES → this business's categories with their services
export async function getBusinessServices() {
  const business = await businessAuth()
  if (!business.success) return { success: false as const, message: UNAUTHORIZED }

  try {
    const data = await prisma.categories.findMany({
      where: { serviceId: business.id, archived: false },
      select: {
        id: true,
        name: true,
        services: {
          where: { archived: false },
          select: { id: true, name: true, duration: true, price: true, categoryId: true, description: true },
        },
      },
      orderBy: { createdAt: "asc" },
    })
    return { success: true as const, data }
  } catch (error) {
    console.error("getBusinessServices", error)
    return { success: false as const, message: "Wystąpił problem z serwerem podczas pobierania danych o usługach" }
  }
}

export type BusinessServicesData = Extract<Awaited<ReturnType<typeof getBusinessServices>>, { success: true }>["data"]
export type BusinessService = BusinessServicesData[number]["services"][number]

// ---------- CATEGORIES ----------

export async function addNewCategory(categoryName: unknown): Promise<ActionResult> {
  const parsed = categoryNameSchema.safeParse({ categoryName })
  if (!parsed.success) return { success: false, message: parsed.error.issues[0]?.message ?? INVALID }

  const business = await businessAuth()
  if (!business.success) return { success: false, message: UNAUTHORIZED }

  const name = parsed.data.categoryName

  try {
    const duplicate = await prisma.categories.findFirst({
      where: { serviceId: business.id, archived: false, name: { equals: name, mode: "insensitive" } },
      select: { id: true },
    })
    if (duplicate) return { success: false, message: "Kategoria już istnieje" }

    await prisma.categories.create({ data: { serviceId: business.id, name }, select: { id: true } })
    return { success: true, message: "Dodano" }
  } catch (error) {
    console.error("addNewCategory", error)
    return { success: false, message: "Wystąpił problem podczas dodawania kategorii" }
  }
}

export async function editCategoryName(categoryId: unknown, categoryName: unknown): Promise<ActionResult> {
  const parsed = categoryNameSchema.safeParse({ categoryName })
  if (!isId(categoryId) || !parsed.success) return { success: false, message: parsed.error?.issues[0]?.message ?? INVALID }

  const business = await businessAuth()
  if (!business.success) return { success: false, message: UNAUTHORIZED }

  const name = parsed.data.categoryName

  try {
    const duplicate = await prisma.categories.findFirst({
      where: { serviceId: business.id, archived: false, name: { equals: name, mode: "insensitive" }, NOT: { id: categoryId } },
      select: { id: true },
    })
    if (duplicate) return { success: false, message: "Kategoria już istnieje" }

    const result = await prisma.categories.updateMany({
      where: { id: categoryId, serviceId: business.id, archived: false },
      data: { name },
    })
    if (result.count === 0) return { success: false, message: CATEGORY_NOT_FOUND }

    return { success: true, message: "Zapisano zmiany" }
  } catch (error) {
    console.error("editCategoryName", error)
    return { success: false, message: "Wystąpił problem podczas zmiany nazwy kategorii" }
  }
}

// Archives the category AND its services – both or neither
export async function deleteCategory(categoryId: unknown): Promise<ActionResult> {
  if (!isId(categoryId)) return { success: false, message: INVALID }

  const business = await businessAuth()
  if (!business.success) return { success: false, message: UNAUTHORIZED }

  try {
    const deleted = await prisma.$transaction(async (tx) => {
      const category = await tx.categories.updateMany({
        where: { id: categoryId, serviceId: business.id, archived: false },
        data: { archived: true },
      })
      if (category.count === 0) return false

      await tx.service.updateMany({
        where: { categoryId, serviceId: business.id },
        data: { archived: true },
      })
      return true
    })

    if (!deleted) return { success: false, message: CATEGORY_NOT_FOUND }
    return { success: true, message: "Usunięto" }
  } catch (error) {
    console.error("deleteCategory", error)
    return { success: false, message: "Wystąpił problem podczas usuwania kategorii" }
  }
}

// ---------- SERVICES ----------

// Category must belong to this business; name must be unique (case-insensitive) among its services
async function checkServiceRules(businessId: string, categoryId: string, name: string, excludeServiceId?: string) {
  const category = await prisma.categories.findFirst({
    where: { id: categoryId, serviceId: businessId, archived: false },
    select: { id: true },
  })
  if (!category) return CATEGORY_NOT_FOUND

  const duplicate = await prisma.service.findFirst({
    where: {
      serviceId: businessId,
      archived: false,
      name: { equals: name, mode: "insensitive" },
      ...(excludeServiceId && { NOT: { id: excludeServiceId } }),
    },
    select: { id: true },
  })
  if (duplicate) return "Taka usługa już istnieje"

  return null
}

export async function addNewService(input: unknown): Promise<ActionResult> {
  const parsed = addServiceSchema.safeParse(input)
  if (!parsed.success) return { success: false, message: parsed.error.issues[0]?.message ?? INVALID }

  const business = await businessAuth()
  if (!business.success) return { success: false, message: UNAUTHORIZED }

  const { name, description, categoryId, price, duration } = parsed.data

  try {
    const ruleError = await checkServiceRules(business.id, categoryId, name)
    if (ruleError) return { success: false, message: ruleError }

    await prisma.service.create({
      data: { serviceId: business.id, categoryId, name, description, price: price.replace(",", "."), duration },
      select: { id: true },
    })
    return { success: true, message: "Dodano usługę" }
  } catch (error) {
    console.error("addNewService", error)
    return { success: false, message: "Wystąpił problem podczas dodawania usługi" }
  }
}

export async function editService(serviceId: unknown, input: unknown): Promise<ActionResult> {
  const parsed = addServiceSchema.safeParse(input)
  if (!isId(serviceId) || !parsed.success) return { success: false, message: parsed.error?.issues[0]?.message ?? INVALID }

  const business = await businessAuth()
  if (!business.success) return { success: false, message: UNAUTHORIZED }

  const { name, description, categoryId, price, duration } = parsed.data

  try {
    const ruleError = await checkServiceRules(business.id, categoryId, name, serviceId)
    if (ruleError) return { success: false, message: ruleError }

    // serviceId (owner) is never written – only this business's service can match
    const result = await prisma.service.updateMany({
      where: { id: serviceId, serviceId: business.id, archived: false },
      data: { categoryId, name, description, price: price.replace(",", "."), duration },
    })
    if (result.count === 0) return { success: false, message: SERVICE_NOT_FOUND }

    return { success: true, message: "Zapisano" }
  } catch (error) {
    console.error("editService", error)
    return { success: false, message: "Wystąpił problem podczas modyfikowania usługi" }
  }
}

export async function deleteService(serviceId: unknown): Promise<ActionResult> {
  if (!isId(serviceId)) return { success: false, message: INVALID }

  const business = await businessAuth()
  if (!business.success) return { success: false, message: UNAUTHORIZED }

  try {
    const result = await prisma.service.updateMany({
      where: { id: serviceId, serviceId: business.id, archived: false },
      data: { archived: true },
    })
    if (result.count === 0) return { success: false, message: SERVICE_NOT_FOUND }

    return { success: true, message: "Usunięto" }
  } catch (error) {
    console.error("deleteService", error)
    return { success: false, message: "Wystąpił problem podczas usuwania usługi" }
  }
}