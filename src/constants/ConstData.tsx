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

export type Cart = {
  id: number
  size: string
  color: string
  totalPrice: number
  quantity: number
}

export type thumbImg = {
  id: number
  smImages: string[]
  mainImage: string
}

export const thumbnailImg: thumbImg[] = [
  {
    id: 1,
    smImages: ["/assets/clothes/image1.png", "/assets/clothes/image1.png", "/assets/clothes/image1.png"],
    mainImage: "/assets/clothes/image1.png",
  },
  {
    id: 2,
    smImages: ["/assets/product/smImage1.png", "/assets/product/smImage2.png", "/assets/product/smImage3.png"],
    mainImage: "/assets/product/mainImage.png",
  },
  {
    id: 3,
    smImages: ["/assets/product/smImage1.png", "/assets/product/smImage2.png", "/assets/product/smImage3.png"],
    mainImage: "/assets/product/mainImage.png",
  },
  {
    id: 4,
    smImages: ["/assets/product/smImage1.png", "/assets/product/smImage2.png", "/assets/product/smImage3.png"],
    mainImage: "/assets/product/mainImage.png",
  },
  {
    id: 5,
    smImages: ["/assets/product/smImage1.png", "/assets/product/smImage2.png", "/assets/product/smImage3.png"],
    mainImage: "/assets/product/mainImage.png",
  },
  {
    id: 6,
    smImages: ["/assets/product/smImage1.png", "/assets/product/smImage2.png", "/assets/product/smImage3.png"],
    mainImage: "/assets/product/mainImage.png",
  },
  {
    id: 7,
    smImages: ["/assets/product/smImage1.png", "/assets/product/smImage2.png", "/assets/product/smImage3.png"],
    mainImage: "/assets/product/mainImage.png",
  },
  {
    id: 8,
    smImages: ["/assets/product/smImage1.png", "/assets/product/smImage2.png", "/assets/product/smImage3.png"],
    mainImage: "/assets/product/mainImage.png",
  },
  {
    id: 9,
    smImages: ["/assets/product/smImage1.png", "/assets/product/smImage2.png", "/assets/product/smImage3.png"],
    mainImage: "/assets/product/mainImage.png",
  },
  {
    id: 10,
    smImages: ["/assets/product/smImage1.png", "/assets/product/smImage2.png", "/assets/product/smImage3.png"],
    mainImage: "/assets/product/mainImage.png",
  },
  {
    id: 11,
    smImages: ["/assets/product/smImage1.png", "/assets/product/smImage2.png", "/assets/product/smImage3.png"],
    mainImage: "/assets/product/mainImage.png",
  },
  {
    id: 12,
    smImages: ["/assets/product/smImage1.png", "/assets/product/smImage2.png", "/assets/product/smImage3.png"],
    mainImage: "/assets/product/mainImage.png",
  },
]

export const cartItems: Cart[] = [
  {
    id: 1,
    size: "Large",
    color: "White",
    quantity: 1,
    totalPrice: 145,
  },
  {
    id: 2,
    size: "Medium",
    color: "Red",
    totalPrice: 180,
    quantity: 1,
  },
  {
    id: 3,
    size: "Large",
    color: "Blue",
    totalPrice: 240,
    quantity: 1,
  },
]

export const collectionsProduct: Product[] = [
  {
    id: 1,
    image: "/assets/clothes/image1.png",
    name: "Gradient Graphic T-Shirt",
    rating: 5.0,
    ratingCount: 5,
    price: 212,
    originalPrice: 232,
    discount: 20,
  },
  {
    id: 2,
    image: "/assets/clothes/image2.png",
    name: "Polo with Contrast Trims",
    rating: 4.0,
    ratingCount: 5,
    price: 145,
  },
  {
    id: 3,
    image: "/assets/clothes/image3.png",
    name: "Polo with Tipping Details",
    rating: 3.0,
    ratingCount: 5,
    price: 80,
  },
  {
    id: 4,
    image: "/assets/clothes/image4.png",
    name: "Sleeve Striped T-shirt",
    rating: 4.5,
    ratingCount: 5,
    price: 210,
  },
  {
    id: 5,
    image: "/assets/clothes/image5.png",
    name: "Faded Skinny Jeans",
    rating: 4.5,
    ratingCount: 5,
    price: 120,
  },
  {
    id: 6,
    image: "/assets/clothes/image6.png",
    name: "Checkered Shirt",
    rating: 3.5,
    ratingCount: 5,
    price: 240,
    originalPrice: 260,
    discount: 20,
  },
  {
    id: 7,
    image: "/assets/clothes/image7.png",
    name: "Vertical Striped Shirt",
    rating: 4.5,
    ratingCount: 5,
    price: 180,
  },
  {
    id: 8,
    image: "/assets/clothes/image8.png",
    name: "T-shirt with Tape Details",
    rating: 4.5,
    ratingCount: 5,
    price: 130,
    originalPrice: 160,
    discount: 30,
  },
  {
    id: 9,
    image: "/assets/clothes/image9.png",
    name: "Courage Graphic T-shirt",
    rating: 4.5,
    ratingCount: 5,
    price: 120,
  },
  {
    id: 10,
    image: "/assets/clothes/image10.png",
    name: "Loose Fit Bermuda Shorts",
    rating: 3.5,
    ratingCount: 5,
    price: 240,
    originalPrice: 260,
    discount: 20,
  },
  {
    id: 11,
    image: "/assets/clothes/image11.png",
    name: "Skinny Fit Jeans",
    rating: 4.5,
    ratingCount: 5,
    price: 180,
  },
  {
    id: 12,
    image: "/assets/clothes/image12.png",
    name: "Black Striped T-Shirt",
    rating: 4.5,
    ratingCount: 5,
    price: 130,
    originalPrice: 160,
    discount: 30,
  },
]
