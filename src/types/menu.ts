// types/menu.ts

export interface Restaurant {
  id: string
  name: string
  slug: string
  logoUrl: string | null
  bannerUrl: string | null
  acceptingOrders: boolean
  currency: string
}

export interface MenuCategory {
  id: string
  name: string
  sortOrder: number
  items: MenuItem[]
}

export interface MenuItem {
  id: string
  name: string
  description: string | null
  price: number
  discountedPrice: number | null
  imageUrl: string | null
  foodType: 'VEG' | 'NON_VEG' | 'VEGAN' | 'EGG'
  status: 'AVAILABLE' | 'SOLD_OUT' | 'HIDDEN'
  isBestseller: boolean
  isSpicy: boolean
  allergens: string[]
  calories: number | null
  tags: string[]
  customizationGroups: CustomizationGroup[]
}

export interface CustomizationGroup {
  id: string
  name: string
  required: boolean
  multiSelect: boolean
  minSelect: number
  maxSelect: number
  options: CustomizationOption[]
}

export interface CustomizationOption {
  id: string
  name: string
  price: number
  isDefault: boolean
}

export interface SelectedCustomization {
  groupId: string
  groupName: string
  optionId: string
  optionName: string
  price: number
}
