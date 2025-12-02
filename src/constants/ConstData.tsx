// Difference of interface {} and type = {}
// Interface can define more than one definition with same name and additional attributes
// While type will throw error if you define two definition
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

export type ProductsProps = {
  productList: Product[]
}

export const topSellingProducts: Product[] = [
  {
    id: 1,
    image: "/assets/homepage/image11.png",
    name: "Vertical Striped Shirt",
    rating: 5.0,
    ratingCount: 5,
    price: 212,
    originalPrice: 232,
    discount: 20,
  },
  {
    id: 2,
    image: "/assets/homepage/image12.png",
    name: "Courage Graphic T-shirt",
    rating: 4.0,
    ratingCount: 5,
    price: 145,
  },
  {
    id: 3,
    image: "/assets/homepage/image13.png",
    name: "Loose Fit Bermuda Shorts",
    rating: 3.0,
    ratingCount: 5,
    price: 80,
  },
  {
    id: 4,
    image: "/assets/homepage/image14.png",
    name: "Faded Skinny Jeans",
    rating: 4.5,
    ratingCount: 5,
    price: 210,
  },
]

export const newArrivalsProducts: Product[] = [
  {
    id: 1,
    image: "/assets/homepage/image7.jpg",
    name: "T-shirt with Tape Details",
    rating: 4.5,
    ratingCount: 5,
    price: 120,
  },
  {
    id: 2,
    image: "/assets/homepage/image8.png",
    name: "Skinny Fit Jeans",
    rating: 3.5,
    ratingCount: 5,
    price: 240,
    originalPrice: 260,
    discount: 20,
  },
  {
    id: 3,
    image: "/assets/homepage/image9.png",
    name: "Checkered Shirt",
    rating: 4.5,
    ratingCount: 5,
    price: 180,
  },
  {
    id: 4,
    image: "/assets/homepage/image10.png",
    name: "Sleeve Striped T-shirt",
    rating: 4.5,
    ratingCount: 5,
    price: 130,
    originalPrice: 160,
    discount: 30,
  },
]
