// Difference of interface {} and type = {}
// Interface can define more than one definition with same name and additional attributes
// While type will throw error if you define two definition

// export interface Product  {
export type Product = {
  id: number
  image: string
  name: string
  category: string
  dressStyle: string
  rating: number
  ratingCount: number
  price: number
  description: string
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

export type CartVariant = {
  size: string
  color: string
}

export type Cart = {
  id: number
  variants: CartVariant[]
  quantity: number
  totalPrice: number
}

// export type Cart = {
//   id: number
//   size: string
//   color: string
//   totalPrice: number
//   quantity: number
// }

// export type Cart = {
//   id: number
// cartId: number
// productId: number
//   size: string
//   color: string
//   totalPrice: number
//   quantity: number
// }

export type thumbImg = {
  id: number
  smImages: string[]
  mainImage: string
}

export type color = {
  id: number
  name: string
  value: string
}

export type size = {
  id: number
  label: string
}

type reviewData = {
  id: number
  name: string
  rating: number
  review: string
  date: string
}

export type FiltersSectionProps = {
  priceRange: number[]
  onPriceChange: (range: number[]) => void
  selectedCategories: string[]
  onCategoryChange: (categories: string[]) => void
  selectedDressStyles: string[]
  onDressStyleChange: (styles: string[]) => void
}

export const categories = ["T-shirts", "Shorts", "Shirts", "Hoodie", "Jeans"]
export const dressStyles = ["Casual", "Formal", "Party", "Gym"]

export const homeReviews = [
  {
    name: "Sarah M.",
    rating: 5,
    review:
      "I'm blown away by the quality and style of the clothes I received from Well.Commerce. From casual wear to elegant dresses, every piece I've bought has exceeded my expectations.",
    blurred: true,
  },
  {
    name: "Sarah M.",
    rating: 5,
    review:
      "I'm blown away by the quality and style of the clothes I received from Well.Commerce. From casual wear to elegant dresses, every piece I've bought has exceeded my expectations.",
    blurred: false,
  },
  {
    name: "Alex K.",
    rating: 5,
    review:
      "Finding clothes that align with my personal style used to be a challenge until I discovered Well.Commerce. The range of options they offer is truly remarkable, catering to a variety of tastes and occasions.",
    blurred: false,
  },
  {
    name: "James L.",
    rating: 5,
    review:
      "As someone who's always on the lookout for unique fashion pieces, I'm thrilled to have stumbled upon Well.Commerce. The selection of clothes is not only diverse but also on-point with the latest trends.",
    blurred: false,
  },
  {
    name: "Moeen",
    rating: 5,
    review:
      "As someone who's always on the lookout for unique fashion pieces, I'm thrilled to have stumbled upon Well.Commerce. The selection of clothes is not only diverse but also on-point with the latest trends.",
    blurred: true,
  },
]

export const reviewsData: reviewData[] = [
  {
    id: 1,
    name: "Samantha D.",
    rating: 4.5,
    review:
      '"I absolutely love this t-shirt! The design is unique and the fabric feels so comfortable. As a fellow designer, I appreciate the attention to detail. It\'s become my favorite go-to shirt."',
    date: "Posted on August 14, 2023",
  },
  {
    id: 2,
    name: "Alex M.",
    rating: 5,
    review:
      '"The t-shirt exceeded my expectations! The colors are vibrant and the print quality is top-notch. Being a UI/UX designer myself, I\'m quite picky about aesthetics, and this t-shirt definitely gets a thumbs up from me."',
    date: "Posted on August 15, 2023",
  },
  {
    id: 3,
    name: "Ethan R.",
    rating: 4,
    review:
      '"This t-shirt is a must-have for anyone who appreciates good design. The minimalistic yet stylish pattern caught my eye, and the fit is perfect. I can see the designer\'s touch in every aspect of this shirt."',
    date: "Posted on August 16, 2023",
  },
]

export const colors: color[] = [
  { id: 1, name: "Green", value: "#00C12B" },
  { id: 2, name: "Red", value: "#F50606" },
  { id: 3, name: "Yellow", value: "#F5DD06" },
  { id: 4, name: "Orange", value: "#F57906" },
  { id: 5, name: "Cyan", value: "#06CAF5" },
  { id: 6, name: "Blue", value: "#063AF5" },
  { id: 7, name: "Purple", value: "#7D06F5" },
  { id: 8, name: "Pink", value: "#F506A4" },
  { id: 9, name: "White", value: "#FFFFFF" },
  { id: 10, name: "Black", value: "#000000" },
]

export const sizes: size[] = [
  { id: 1, label: "Small" },
  { id: 2, label: "Medium" },
  { id: 3, label: "Large" },
  { id: 4, label: "X-Large" },
  { id: 5, label: "XX-Large" },
  { id: 6, label: "3X-Large" },
]

export const cartItems: Cart[] = [
  {
    id: 1,
    variants: [
      {
        size: "Large",
        color: "White",
      },
      {
        size: "Medium",
        color: "Red",
      },
    ],
    quantity: 2,
    totalPrice: 424,
  },
  {
    id: 2,
    variants: [
      {
        size: "X-Large",
        color: "Blue",
      },
    ],
    totalPrice: 180,
    quantity: 1,
  },
  {
    id: 3,
    variants: [
      {
        size: "X-Large",
        color: "Blue",
      },
    ],
    totalPrice: 180,
    quantity: 1,
  },
]

export const collectionsProduct: Product[] = [
  {
    id: 1,
    image: "/assets/clothes/image1.png",
    name: "Gradient Graphic T-Shirt",
    category: "T-shirts",
    dressStyle: "Casual",
    rating: 5.0,
    ratingCount: 5,
    price: 212,
    description: "A stylish gradient graphic tee made from soft cotton, perfect for everyday casual wear.",
    originalPrice: 232,
    discount: 20,
  },
  {
    id: 2,
    image: "/assets/clothes/image2.png",
    name: "Polo with Contrast Trims",
    category: "Shirts",
    dressStyle: "Casual",
    rating: 4.0,
    ratingCount: 5,
    price: 145,
    description: "A classic polo shirt enhanced with modern contrast trims for a clean and refined look.",
  },
  {
    id: 3,
    image: "/assets/clothes/image3.png",
    name: "Polo with Tipping Details",
    category: "Shirts",
    dressStyle: "Casual",
    rating: 3.0,
    ratingCount: 5,
    price: 80,
    description: "A lightweight polo featuring subtle tipping details on the collar and sleeves.",
  },
  {
    id: 4,
    image: "/assets/clothes/image4.png",
    name: "Sleeve Striped T-shirt",
    category: "T-shirts",
    dressStyle: "Gym",
    rating: 4.5,
    ratingCount: 5,
    price: 210,
    description: "A comfortable tee designed with sporty sleeve stripes for a casual yet active look.",
  },
  {
    id: 5,
    image: "/assets/clothes/image5.png",
    name: "Faded Skinny Jeans",
    category: "Jeans",
    dressStyle: "Casual",
    rating: 4.5,
    ratingCount: 5,
    price: 120,
    description: "Slim, stylish faded skinny jeans with a modern washed finish for everyday wear.",
  },
  {
    id: 6,
    image: "/assets/clothes/image6.png",
    name: "Checkered Shirt",
    category: "Shirts",
    dressStyle: "Formal",
    rating: 3.5,
    ratingCount: 5,
    price: 240,
    originalPrice: 260,
    discount: 20,
    description: "A timeless checkered shirt made with breathable fabric, ideal for relaxed or smart casual outfits.",
  },
  {
    id: 7,
    image: "/assets/clothes/image7.png",
    name: "Vertical Striped Shirt",
    category: "Shirts",
    dressStyle: "Formal",
    rating: 4.5,
    ratingCount: 5,
    price: 180,
    description: "A relaxed-fit shirt with vertical stripes that create a clean and flattering silhouette.",
  },
  {
    id: 8,
    image: "/assets/clothes/image8.png",
    name: "T-shirt with Tape Details",
    category: "T-shirts",
    dressStyle: "Party",
    rating: 4.5,
    ratingCount: 5,
    price: 130,
    originalPrice: 160,
    discount: 30,
    description: "A modern tee accented with stylish tape details for an urban streetwear look.",
  },
  {
    id: 9,
    image: "/assets/clothes/image9.png",
    name: "Courage Graphic T-shirt",
    category: "T-shirts",
    dressStyle: "Party",
    rating: 4.5,
    ratingCount: 5,
    price: 120,
    description: "A bold graphic tee featuring inspiring artwork, crafted from soft and breathable cotton.",
  },
  {
    id: 10,
    image: "/assets/clothes/image10.png",
    name: "Loose Fit Bermuda Shorts",
    category: "Shorts",
    dressStyle: "Casual",
    rating: 3.5,
    ratingCount: 5,
    price: 240,
    originalPrice: 260,
    discount: 20,
    description: "Comfortable loose-fit Bermuda shorts designed for relaxed summer days and casual outings.",
  },
  {
    id: 11,
    image: "/assets/clothes/image11.png",
    name: "Skinny Fit Jeans",
    category: "Jeans",
    dressStyle: "Casual",
    rating: 4.5,
    ratingCount: 5,
    price: 180,
    description: "Versatile skinny-fit jeans with a sleek silhouette and comfortable stretch fabric.",
  },
  {
    id: 12,
    image: "/assets/clothes/image12.png",
    name: "Black Striped T-Shirt",
    category: "T-shirts",
    dressStyle: "Casual",
    rating: 4.5,
    ratingCount: 5,
    price: 130,
    originalPrice: 160,
    discount: 30,
    description: "A modern black tee enhanced with subtle stripe details for a clean everyday look.",
  },
]

export const thumbnailImg: thumbImg[] = [
  {
    id: 1,
    smImages: ["/assets/clothes/image1.png", "/assets/clothes/image1.png", "/assets/clothes/image1.png"],
    mainImage: "/assets/clothes/image1.png",
  },
  {
    id: 2,
    smImages: ["/assets/clothes/image2.png", "/assets/clothes/image2.png", "/assets/clothes/image2.png"],
    mainImage: "/assets/clothes/image2.png",
  },
  {
    id: 3,
    smImages: ["/assets/clothes/image3.png", "/assets/clothes/image3.png", "/assets/clothes/image3.png"],
    mainImage: "/assets/clothes/image3.png",
  },
  {
    id: 4,
    smImages: ["/assets/clothes/image4.png", "/assets/clothes/image4.png", "/assets/clothes/image4.png"],
    mainImage: "/assets/clothes/image4.png",
  },
  {
    id: 5,
    smImages: ["/assets/clothes/image5.png", "/assets/clothes/image5.png", "/assets/clothes/image5.png"],
    mainImage: "/assets/clothes/image5.png",
  },
  {
    id: 6,
    smImages: ["/assets/clothes/image6.png", "/assets/clothes/image6.png", "/assets/clothes/image6.png"],
    mainImage: "/assets/clothes/image6.png",
  },
  {
    id: 7,
    smImages: ["/assets/clothes/image7.png", "/assets/clothes/image7.png", "/assets/clothes/image7.png"],
    mainImage: "/assets/clothes/image7.png",
  },
  {
    id: 8,
    smImages: ["/assets/clothes/image8.png", "/assets/clothes/image8.png", "/assets/clothes/image8.png"],
    mainImage: "/assets/clothes/image8.png",
  },
  {
    id: 9,
    smImages: ["/assets/clothes/image9.png", "/assets/clothes/image9.png", "/assets/clothes/image9.png"],
    mainImage: "/assets/clothes/image9.png",
  },
  {
    id: 10,
    smImages: ["/assets/clothes/image10.png", "/assets/clothes/image10.png", "/assets/clothes/image10.png"],
    mainImage: "/assets/clothes/image10.png",
  },
  {
    id: 11,
    smImages: ["/assets/clothes/image11.png", "/assets/clothes/image11.png", "/assets/clothes/image11.png"],
    mainImage: "/assets/clothes/image11.png",
  },
  {
    id: 12,
    smImages: ["/assets/clothes/image12.png", "/assets/clothes/image12.png", "/assets/clothes/image12.png"],
    mainImage: "/assets/clothes/image12.png",
  },
]
