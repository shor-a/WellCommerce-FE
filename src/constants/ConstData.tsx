// Difference of interface {} and type = {}
// Interface can define more than one definition with same name and additional attributes
// While type will throw error if you define two definition

// export interface Product  {
export type Product = {
  id: number
  image: string
  name: string
  rating: number
  ratingCount: number
  price: number
  originalPrice?: number
  discount?: number
}

export type PropsProducts = {
  productList: Product[]
}
export type PropsProductsTitle = {
  title: string
  productList: Product[]
}

export const topSellingProducts: Product[] = [
  {
    id: 1,
    image: "/assets/general/image11.png",
    name: "Vertical Striped Shirt",
    rating: 5.0,
    ratingCount: 5,
    price: 212,
    originalPrice: 232,
    discount: 20,
  },
  {
    id: 2,
    image: "/assets/general/image12.png",
    name: "Courage Graphic T-shirt",
    rating: 4.0,
    ratingCount: 5,
    price: 145,
  },
  {
    id: 3,
    image: "/assets/general/image13.png",
    name: "Loose Fit Bermuda Shorts",
    rating: 3.0,
    ratingCount: 5,
    price: 80,
  },
  {
    id: 4,
    image: "/assets/general/image14.png",
    name: "Faded Skinny Jeans",
    rating: 4.5,
    ratingCount: 5,
    price: 210,
  },
]

export const newArrivalsProducts: Product[] = [
  {
    id: 1,
    image: "/assets/general/image7.jpg",
    name: "T-shirt with Tape Details",
    rating: 4.5,
    ratingCount: 5,
    price: 120,
  },
  {
    id: 2,
    image: "/assets/general/image8.png",
    name: "Skinny Fit Jeans",
    rating: 3.5,
    ratingCount: 5,
    price: 240,
    originalPrice: 260,
    discount: 20,
  },
  {
    id: 3,
    image: "/assets/general/image9.png",
    name: "Checkered Shirt",
    rating: 4.5,
    ratingCount: 5,
    price: 180,
  },
  {
    id: 4,
    image: "/assets/general/image10.png",
    name: "Sleeve Striped T-shirt",
    rating: 4.5,
    ratingCount: 5,
    price: 130,
    originalPrice: 160,
    discount: 30,
  },
]

export const youMightAlsoLike: Product[] = [
  {
    id: 1,
    image: "/assets/productdetail/image10.png",
    name: "T-shirt with Tape Details",
    rating: 4.5,
    ratingCount: 5,
    price: 120,
  },
  {
    id: 2,
    image: "/assets/productdetail/image9.png",
    name: "Skinny Fit Jeans",
    rating: 3.5,
    ratingCount: 5,
    price: 240,
    originalPrice: 260,
    discount: 20,
  },
  {
    id: 3,
    image: "/assets/productdetail/image7.png",
    name: "Checkered Shirt",
    rating: 4.5,
    ratingCount: 5,
    price: 180,
  },
  {
    id: 4,
    image: "/assets/productdetail/image8.png",
    name: "Sleeve Striped T-shirt",
    rating: 4.5,
    ratingCount: 5,
    price: 130,
    originalPrice: 160,
    discount: 30,
  },
]
