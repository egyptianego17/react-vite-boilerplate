import { httpClient } from '@/config/api/httpClient'

/**
 * Replace `Item` with your resource type and the `/items` path with your
 * backend endpoint. Delete the operations you don't need.
 *
 * Then:
 *   1. Re-export from `src/api/index.ts`
 *   2. Add a query-key namespace in `src/api/utils/queryKeys.ts`
 *   3. Build feature-level hooks in `src/features/<feature>/hooks/`
 */

export interface Item {
  id: string
  name: string
}

export interface CreateItemRequest {
  name: string
}

export interface UpdateItemRequest {
  name?: string
}

export const listItems = async (): Promise<Item[]> => {
  const response = await httpClient.get<Item[]>('/items')
  return response.data
}

export const getItem = async (id: string): Promise<Item> => {
  const response = await httpClient.get<Item>(`/items/${id}`)
  return response.data
}

export const createItem = async (data: CreateItemRequest): Promise<Item> => {
  const response = await httpClient.post<Item>('/items', data)
  return response.data
}

export const updateItem = async (
  id: string,
  data: UpdateItemRequest
): Promise<Item> => {
  const response = await httpClient.patch<Item>(`/items/${id}`, data)
  return response.data
}

export const deleteItem = async (id: string): Promise<void> => {
  await httpClient.delete(`/items/${id}`)
}

export const itemsApi = {
  list: listItems,
  get: getItem,
  create: createItem,
  update: updateItem,
  delete: deleteItem,
}
