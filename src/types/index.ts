export interface Product {
  id: string
  name: string
  description: string
  price: number
  category: 'BLANKET' | 'QUILT' | 'COMFORTER' | 'BEDSHEET' | 'PILLOW_COVER'
  imageUrl: string
  createdAt?: Date
  updatedAt?: Date
}

export interface CartItem extends Product {
  quantity: number
}

export interface Admin {
  id: string
  email: string
  password: string
}

export interface ContactForm {
  name: string
  email: string
  message: string
}