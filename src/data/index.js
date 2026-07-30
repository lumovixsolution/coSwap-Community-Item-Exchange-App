import { items } from './items'
import { users, currentUser } from './users'
import { categories } from './categories'
import { notifications } from './notifications'
import { chats } from './chats'
import { reviews, onboardingSlides, activityData, achievements } from './extras'

export {
  items,
  users,
  currentUser,
  categories,
  notifications,
  chats,
  reviews,
  onboardingSlides,
  activityData,
  achievements,
}

export const getUserById = (id) => users.find((u) => u.id === id)
export const getItemById = (id) => items.find((i) => i.id === id)
export const getChatById = (id) => chats.find((c) => c.id === id)
export const getCategoryById = (id) => categories.find((c) => c.id === id)

export const enrichItem = (item) => ({
  ...item,
  owner: getUserById(item.ownerId),
  categoryInfo: getCategoryById(item.category),
})

export const enrichedItems = items.map(enrichItem)
