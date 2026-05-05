export const featuredCategories = ["Pizza", "Biryani", "Desserts"];

export const restaurants = [
  {
    id: "urban-crust",
    name: "Urban Crust",
    image:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=900&q=80",
    bannerImage:
      "https://images.unsplash.com/photo-1514326640560-7d063ef2aed5?auto=format&fit=crop&w=1400&q=80",
    rating: 4.7,
    deliveryTime: "25-30 min",
    deliveryFee: 39,
    cuisine: "Italian, Pizza, Garlic Bread",
    location: "Bandra West",
    categories: ["Pizza", "Desserts"],
    menuCategories: [
      {
        id: "popular",
        name: "Popular Picks",
        items: [
          {
            id: "uc-margherita",
            name: "Margherita Pizza",
            price: 289,
            description: "Wood-fired crust with San Marzano tomato sauce and mozzarella.",
            image:
              "https://images.unsplash.com/photo-1604382355076-af4b0eb60143?auto=format&fit=crop&w=800&q=80",
            isVeg: true,
          },
          {
            id: "uc-truffle-fries",
            name: "Truffle Fries",
            price: 189,
            description: "Crisp fries tossed in truffle oil, parmesan, and sea salt.",
            image:
              "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=800&q=80",
            isVeg: true,
          },
        ],
      },
      {
        id: "pizza",
        name: "Signature Pizza",
        items: [
          {
            id: "uc-burrata-blaze",
            name: "Burrata Blaze",
            price: 429,
            description: "Roasted cherry tomatoes, basil pesto, creamy burrata, and chili honey.",
            image:
              "https://images.unsplash.com/photo-1541745537411-b8046dc6d66c?auto=format&fit=crop&w=800&q=80",
            isVeg: true,
          },
          {
            id: "uc-pepperoni",
            name: "Pepperoni Heat",
            price: 459,
            description: "Pepperoni, smoked scamorza, and a spicy tomato reduction.",
            image:
              "https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=800&q=80",
            isVeg: false,
          },
        ],
      },
      {
        id: "desserts",
        name: "Afters",
        items: [
          {
            id: "uc-tiramisu",
            name: "Classic Tiramisu",
            price: 219,
            description: "Mascarpone layers, espresso soak, cocoa dust.",
            image:
              "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=800&q=80",
            isVeg: true,
          },
        ],
      },
    ],
  },
  {
    id: "royal-dum-house",
    name: "Royal Dum House",
    image:
      "https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?auto=format&fit=crop&w=900&q=80",
    bannerImage:
      "https://images.unsplash.com/photo-1701579231305-d84d8af9a3fd?auto=format&fit=crop&w=1400&q=80",
    rating: 4.8,
    deliveryTime: "30-35 min",
    deliveryFee: 49,
    cuisine: "Hyderabadi, North Indian, Kebabs",
    location: "Andheri East",
    categories: ["Biryani"],
    menuCategories: [
      {
        id: "bestsellers",
        name: "Bestsellers",
        items: [
          {
            id: "rdh-chicken-biryani",
            name: "Hyderabadi Chicken Biryani",
            price: 349,
            description: "Saffron basmati, tender chicken, dum-cooked with caramelized onions.",
            image:
              "https://images.unsplash.com/photo-1563379091339-03246963d29c?auto=format&fit=crop&w=800&q=80",
            isVeg: false,
          },
          {
            id: "rdh-paneer-biryani",
            name: "Paneer Zafrani Biryani",
            price: 319,
            description: "Paneer tikka chunks, mint masala rice, and cool raita.",
            image:
              "https://images.unsplash.com/photo-1642821373181-696a54913e93?auto=format&fit=crop&w=800&q=80",
            isVeg: true,
          },
        ],
      },
      {
        id: "sides",
        name: "Sides",
        items: [
          {
            id: "rdh-kebab-platter",
            name: "Smoked Kebab Platter",
            price: 389,
            description: "Seekh kebab, shami bites, onion salad, and mint chutney.",
            image:
              "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?auto=format&fit=crop&w=800&q=80",
            isVeg: false,
          },
          {
            id: "rdh-double-ka-meetha",
            name: "Double Ka Meetha",
            price: 179,
            description: "Toasted bread pudding with saffron milk and nuts.",
            image:
              "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=800&q=80",
            isVeg: true,
          },
        ],
      },
    ],
  },
  {
    id: "sugar-cloud",
    name: "Sugar Cloud",
    image:
      "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=900&q=80",
    bannerImage:
      "https://images.unsplash.com/photo-1488477304112-4944851de03d?auto=format&fit=crop&w=1400&q=80",
    rating: 4.6,
    deliveryTime: "20-25 min",
    deliveryFee: 29,
    cuisine: "Desserts, Bakery, Ice Cream",
    location: "Lower Parel",
    categories: ["Desserts"],
    menuCategories: [
      {
        id: "must-try",
        name: "Must Try",
        items: [
          {
            id: "sc-choco-lava",
            name: "Choco Lava Jar",
            price: 199,
            description: "Warm dark chocolate sponge, ganache, and vanilla cream.",
            image:
              "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=800&q=80",
            isVeg: true,
          },
          {
            id: "sc-mango-cheesecake",
            name: "Mango Cheesecake",
            price: 229,
            description: "No-bake cream cheese filling with Alphonso mango glaze.",
            image:
              "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=800&q=80",
            isVeg: true,
          },
        ],
      },
      {
        id: "ice-cream",
        name: "Ice Cream Bar",
        items: [
          {
            id: "sc-cookie-sandwich",
            name: "Cookie Ice Cream Sandwich",
            price: 189,
            description: "Chocolate chip cookies, salted caramel ice cream, fudge drizzle.",
            image:
              "https://images.unsplash.com/photo-1567206563064-6f60f40a2b57?auto=format&fit=crop&w=800&q=80",
            isVeg: true,
          },
          {
            id: "sc-strawberry-gelato",
            name: "Strawberry Gelato Tub",
            price: 249,
            description: "Fresh strawberry churn with a creamy Italian-style finish.",
            image:
              "https://images.unsplash.com/photo-1504753793650-d4a2b783c15e?auto=format&fit=crop&w=800&q=80",
            isVeg: true,
          },
        ],
      },
    ],
  },
];

export function getRestaurantById(restaurantId) {
  return restaurants.find((restaurant) => restaurant.id === restaurantId);
}
