/**
 * FoodExpress - Restaurant & Catalog Data Module
 * Contains realistic dummy datasets and query functions for restaurants and food items.
 */

const CATEGORIES = [
  { id: 'pizza', name: 'Pizza', icon: '🍕' },
  { id: 'burgers', name: 'Burgers', icon: '🍔' },
  { id: 'biryani', name: 'Biryani', icon: '🍚' },
  { id: 'asian', name: 'Asian', icon: '🍜' },
  { id: 'mexican', name: 'Mexican', icon: '🌮' },
  { id: 'healthy', name: 'Healthy', icon: '🥗' },
  { id: 'desserts', name: 'Desserts', icon: '🍰' },
  { id: 'beverages', name: 'Drinks', icon: '🥤' }
];

const STATIC_RESTAURANTS = [
  {
    id: 1,
    name: "The Italian Crust",
    cuisine: "Italian • Artisanal Pizza • Pasta",
    category: "pizza",
    rating: 4.8,
    reviewsCount: 340,
    deliveryTime: "25-35 min",
    deliveryFee: 2.99,
    minOrder: 15.00,
    address: "452 Little Italy Ave, Downtown",
    phone: "+1 (555) 234-5678",
    imageUrl: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80",
    isOpen: true,
    isFeatured: true,
    promo: "20% OFF ABOVE $30",
    menu: [
      {
        id: 101,
        name: "Classic Margherita Pizza",
        description: "Fresh San Marzano tomatoes, buffalo mozzarella, fresh basil, and extra virgin olive oil.",
        price: 14.99,
        category: "pizza",
        isVeg: true,
        imageUrl: "https://images.unsplash.com/photo-1604382355076-af4b0eb60143?auto=format&fit=crop&w=500&q=80",
        isAvailable: true,
        isPopular: true
      },
      {
        id: 102,
        name: "Double Pepperoni Fire",
        description: "Spicy pepperoni layers, mozzarella cheese, chili flakes, and rich marinara sauce.",
        price: 17.50,
        category: "pizza",
        isVeg: false,
        imageUrl: "https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=500&q=80",
        isAvailable: true,
        isPopular: true
      },
      {
        id: 103,
        name: "Truffle Mushroom Fettuccine",
        description: "Handmade fettuccine ribbons with wild forest mushrooms and aromatic white truffle cream.",
        price: 18.25,
        category: "pasta",
        isVeg: true,
        imageUrl: "images/Truffle-Mushroom-Pasta9.jpg",
        isAvailable: true,
        isPopular: false
      },
      {
        id: 104,
        name: "Crispy Garlic Dough Balls",
        description: "Warm oven-baked dough balls served with house garlic herb butter dip.",
        price: 7.99,
        category: "starters",
        isVeg: true,
        imageUrl: "https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?auto=format&fit=crop&w=500&q=80",
        isAvailable: true,
        isPopular: false
      },
      {
        id: 105,
        name: "Classic Italian Tiramisu",
        description: "Layers of espresso-soaked savoiardi ladyfingers and whipped mascarpone cream dusted with cocoa.",
        price: 8.50,
        category: "desserts",
        isVeg: true,
        imageUrl: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=500&q=80",
        isAvailable: true,
        isPopular: true
      },
      {
        id: 106,
        name: "Four Cheese Pizza",
        description: "Mozzarella, parmesan, cheddar and gorgonzola cheese",
        price: 200,
        category: "pizza",
        isVeg: true,
        imageUrl: "images/Four Cheese Pizza.jpg",
        isAvailable: true,
        isPopular: false
      }
    ]
  },
  {
    id: 2,
    name: "Burger Nation",
    cuisine: "American • Gourmet Burgers • Shakes",
    category: "burgers",
    rating: 4.7,
    reviewsCount: 520,
    deliveryTime: "20-30 min",
    deliveryFee: 1.99,
    minOrder: 12.00,
    address: "782 Broadway Blvd, Uptown",
    phone: "+1 (555) 345-6789",
    imageUrl: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=600&q=80",
    isOpen: true,
    isFeatured: true,
    promo: "FREE DELIVERY",
    menu: [
      {
        id: 201,
        name: "The Smokey BBQ Bacon Burger",
        description: "Aged Angus beef patty, hickory smoked bacon, cheddar, crispy onion rings, and secret BBQ relish.",
        price: 200,
        category: "burgers",
        isVeg: false,
        imageUrl: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=500&q=80",
        isAvailable: true,
        isPopular: true
      },
      {
        id: 202,
        name: "Crispy Peri-Peri Chicken Burger",
        description: "Buttermilk fried chicken breast coated in zesty peri-peri spice with crunch lettuce & garlic mayo.",
        price: 130,
        category: "burgers",
        isVeg: false,
        imageUrl: "https://images.unsplash.com/photo-1625813506062-0aeb1d7a094b?auto=format&fit=crop&w=500&q=80",
        isAvailable: true,
        isPopular: true
      },
      {
        id: 203,
        name: "Truffle Parmesan Loaded Fries",
        description: "Golden crispy skin-on fries drizzled with truffle oil and aged shaved parmesan cheese.",
        price: 120,
        category: "sides",
        isVeg: true,
        imageUrl: "images/Truffle Parmesan Loaded Fries.jpg",
        isAvailable: true,
        isPopular: true
      },
      {
        id: 204,
        name: "Salted Caramel Thick Milkshake",
        description: "Rich hand-spun vanilla bean ice cream with salted sea caramel swirl and whipped cream topping.",
        price: 100,
        category: "beverages",
        isVeg: true,
        imageUrl: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=500&q=80",
        isAvailable: true,
        isPopular: false
      }
    ]
  },
  {
    id: 3,
    name: "Royal Biryani House",
    cuisine: "Indian • Hyderabadi Dum Biryani • Mughlai",
    category: "biryani",
    rating: 4.9,
    reviewsCount: 780,
    deliveryTime: "30-45 min",
    deliveryFee: 2.49,
    minOrder: 18.00,
    address: "12 Spice Market Road, Midtown",
    phone: "+1 (555) 456-7890",
    imageUrl: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80",
    isOpen: true,
    isFeatured: true,
    promo: "FLAT $5 OFF",
    menu: [
      {
        id: 301,
        name: "Hyderabadi Chicken Dum Biryani",
        description: "Fragrant basmati rice layered with tender marinated chicken, saffron, caramelised onions, served with mirchi ka salan and raita.",
        price: 16.99,
        category: "biryani",
        isVeg: false,
        imageUrl: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=500&q=80",
        isAvailable: true,
        isPopular: true
      },
      {
        id: 302,
        name: "Royal Shahi Paneer Biryani",
        description: "Slow-cooked aromatic basmati rice with grilled spiced cottage cheese cubes, cashews, and golden fried onions.",
        price: 15.49,
        category: "biryani",
        isVeg: true,
        imageUrl: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&w=500&q=80",
        isAvailable: true,
        isPopular: true
      },
      {
        id: 303,
        name: "Butter Garlic Naan (2 pcs)",
        description: "Clay oven baked tandoori bread brushed with melted butter and fresh minced garlic.",
        price: 4.50,
        category: "breads",
        isVeg: true,
        imageUrl: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=500&q=80",
        isAvailable: true,
        isPopular: false
      },
      {
        id: 304,
        name: "Gulab Jamun (3 pcs)",
        description: "Warm soft milk dumplings soaked in cardamom and saffron scented sugar syrup.",
        price: 5.99,
        category: "desserts",
        isVeg: true,
        imageUrl: "images/gulab-jamun-recipe-01.webp",
        isAvailable: true,
        isPopular: false
      },
       {
    id: 305,
    name: "Mutton Dum Biryani",
    description: "Tender mutton pieces layered with fragrant basmati rice, saffron, fried onions, and aromatic spices.",
    price: 159,
    category: "biryani",
    isVeg: false,
    imageUrl: "images/Mutton Dum Biryani.jpg",
    isAvailable: true,
    isPopular: true
  },
  {
    id: 306,
    name: "Chicken Seekh Kebab",
    description: "Juicy minced chicken kebabs grilled with herbs, onions, and traditional Mughlai spices.",
    price: 150,
    category: "starters",
    isVeg: false,
    imageUrl: "images/Chicken Seekh Kebab.jpg",
    isAvailable: true,
    isPopular: true
  },
  {
    id: 307,
    name: "Paneer Tikka",
    description: "Char-grilled paneer cubes marinated with yogurt, bell peppers, and aromatic Indian spices.",
    price: 100,
    category: "starters",
    isVeg: true,
    imageUrl: "images/Paneer Tikka.jpg",
    isAvailable: true,
    isPopular: true
  },
  {
    id: 308,
    name: "Butter Chicken",
    description: "Tender chicken cooked in a creamy tomato, butter, and aromatic spice gravy.",
    price: 200,
    category: "main course",
    isVeg: false,
    imageUrl: "images/Butter Chicken.jpg",
    isAvailable: true,
    isPopular: true
  },
  {
    id: 309,
    name: "Rasmalai",
    description: "Soft cottage-cheese dumplings soaked in chilled saffron-cardamom milk and topped with pistachios.",
    price: 100,
    category: "desserts",
    isVeg: true,
    imageUrl: "images/Rasmalai.jpg",
    isAvailable: true,
    isPopular: false
  }
    ]
  },
  {
    id: 4,
    name: "Tokyo Ramen & Sushi",
    cuisine: "Japanese • Fresh Sushi • Tonkotsu Ramen",
    category: "asian",
    rating: 4.8,
    reviewsCount: 410,
    deliveryTime: "25-40 min",
    deliveryFee: 3.49,
    minOrder: 20.00,
    address: "31 Sakura Lane, East Side",
    phone: "+1 (555) 567-8901",
    imageUrl: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=600&q=80",
    isOpen: true,
    isFeatured: false,
    promo: null,
    menu: [
      {
        id: 401,
        name: "Rich Tonkotsu Pork Ramen",
        description: "12-hour pork bone broth, springy noodles, chashu pork belly, soft-boiled ajitsuke tamago egg, and scallions.",
        price: 16.50,
        category: "ramen",
        isVeg: false,
        imageUrl: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=500&q=80",
        isAvailable: true,
        isPopular: true
      },
      {
        id: 402,
        name: "Salmon & Tuna Nigiri Combo (8 pcs)",
        description: "Freshly sliced Atlantic salmon and Yellowfin tuna over hand-pressed seasoned sushi rice.",
        price: 19.99,
        category: "sushi",
        isVeg: false,
        imageUrl: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=500&q=80",
        isAvailable: true,
        isPopular: true
      },
      {
        id: 403,
        name: "Crispy Vegetable Gyoza (6 pcs)",
        description: "Pan-fried Japanese dumplings stuffed with cabbage, shiitake mushrooms, and sesame dip.",
        price: 7.50,
        category: "appetizers",
        isVeg: true,
        imageUrl: "https://images.unsplash.com/photo-1498654896293-37aacf113fd9?auto=format&fit=crop&w=500&q=80",
        isAvailable: true,
        isPopular: false
      },
      {
      id: 404,
      name: "Spicy Miso Chicken Ramen",
      description: "Japanese miso broth with tender chicken, noodles, spring onions, and a spicy chili finish.",
      price: 15.99,
      category: "ramen",
      isVeg: false,
      imageUrl: "images/Spicy Miso Chicken.jpg",
      isAvailable: true,
      isPopular: true
    },
    {
      id: 405,
      name: "California Roll (8 pcs)",
      description: "Sushi rolls filled with avocado, cucumber, and crab stick, served with soy sauce.",
      price: 12.50,
      category: "sushi",
      isVeg: false,
      imageUrl: "images/California Roll.jpg",
      isAvailable: true,
      isPopular: true
    }
    
  ]
},
  
  {
    id: 5,
    name: "Taco Fiesta",
    cuisine: "Mexican • Street Tacos • Quesadillas",
    category: "mexican",
    rating: 4.6,
    reviewsCount: 290,
    deliveryTime: "20-35 min",
    deliveryFee: 1.49,
    minOrder: 10.00,
    address: "94 Fiesta Plaza, West End",
    phone: "+1 (555) 678-9012",
    imageUrl: "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?auto=format&fit=crop&w=600&q=80",
    isOpen: true,
    isFeatured: false,
    promo: "BUY 1 GET 1 ON TACOS",
    menu: [
      {
        id: 501,
        name: "Carne Asada Street Tacos (3 pcs)",
        description: "Marinated grilled flank steak in warm corn tortillas with salsa verde, cilantro, and diced white onions.",
        price: 12.99,
        category: "tacos",
        isVeg: false,
        imageUrl: "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?auto=format&fit=crop&w=500&q=80",
        isAvailable: true,
        isPopular: true
      },
      {
        id: 502,
        name: "Cheesy Loaded Chicken Quesadilla",
        description: "Toasted flour tortilla packed with grilled chipotle chicken, jack cheese, peppers, and sour cream.",
        price: 11.50,
        category: "quesadillas",
        isVeg: false,
        imageUrl: "https://images.unsplash.com/photo-1618040996337-56904b7850b9?auto=format&fit=crop&w=500&q=80",
        isAvailable: true,
        isPopular: false
      },
      {
        id: 503,
        name: "Fresh Guacamole & Tortilla Chips",
        description: "Fresh Hass avocados hand-mashed with lime juice, jalapeños, tomatoes, and sea salt.",
        price: 6.99,
        category: "sides",
        isVeg: true,
        imageUrl: "https://images.unsplash.com/photo-1541288097308-7b8e3f58c4c6?auto=format&fit=crop&w=500&q=80",
        isAvailable: true,
        isPopular: true
      }
    ]
  },
  {
    id: 6,
    name: "Green Bowls & Salads",
    cuisine: "Healthy • Superfood Bowls • Smoothies",
    category: "healthy",
    rating: 4.9,
    reviewsCount: 195,
    deliveryTime: "15-25 min",
    deliveryFee: 1.99,
    minOrder: 15.00,
    address: "21 Eco Green Street, South Park",
    phone: "+1 (555) 789-0123",
    imageUrl: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80",
    isOpen: true,
    isFeatured: true,
    promo: "15% OFF ALL BOWLS",
    menu: [
      {
        id: 601,
        name: "Avocado Quinoa Power Bowl",
        description: "Tri-color quinoa, baby spinach, roasted sweet potato, creamy avocado, pumpkin seeds, and tahini lemon dressing.",
        price: 13.99,
        category: "bowls",
        isVeg: true,
        imageUrl: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=500&q=80",
        isAvailable: true,
        isPopular: true
      },
      {
        id: 602,
        name: "Açaí Berry Energy Bowl",
        description: "Organic frozen açaí purée topped with fresh strawberries, blueberries, banana slices, and toasted granola.",
        price: 11.50,
        category: "bowls",
        isVeg: true,
        imageUrl: "https://images.unsplash.com/photo-1590301157890-4810ed352733?auto=format&fit=crop&w=500&q=80",
        isAvailable: true,
        isPopular: true
      },
      {
        id: 603,
        name: "Tropical Mango Matcha Smoothie",
        description: "Ceremonial green matcha blended with sweet ripe mango, coconut milk, and chia seeds.",
        price: 6.50,
        category: "beverages",
        isVeg: true,
        imageUrl: "https://images.unsplash.com/photo-1553530666-ba11a7da3888?auto=format&fit=crop&w=500&q=80",
        isAvailable: true,
        isPopular: false
      }
    ]
  },
  {
    id: 7,
    name: "Sweet Tooth Bakery",
    cuisine: "Desserts • Artisanal Cakes • Ice Cream",
    category: "desserts",
    rating: 4.8,
    reviewsCount: 360,
    deliveryTime: "20-30 min",
    deliveryFee: 2.00,
    minOrder: 10.00,
    address: "105 Sugar Creek Road, Central",
    phone: "+1 (555) 890-1234",
    imageUrl: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=600&q=80",
    isOpen: true,
    isFeatured: false,
    promo: null,
    menu: [
      {
        id: 701,
        name: "Belgian Molten Chocolate Cake",
        description: "Warm individual chocolate sponge cake with a gooey, decadent chocolate ganache center.",
        price: 9.99,
        category: "desserts",
        isVeg: true,
        imageUrl: "images/Belgian Molten Chocolate Cake.jpg",
        isAvailable: true,
        isPopular: true
      },
      {
        id: 702,
        name: "New York Red Velvet Cheesecake",
        description: "Classic creamy baked cheesecake marbled with velvet chocolate crumb over a graham crust.",
        price: 8.99,
        category: "desserts",
        isVeg: true,
        imageUrl: "images/New York Red Velvet Cheesecake.jpg",
        isAvailable: true,
        isPopular: true
      }
    ]
  },
  {
    id: 8,
    name: "Spicy Wok Asian",
    cuisine: "Chinese • Noodles • Dim Sum",
    category: "asian",
    rating: 4.6,
    reviewsCount: 280,
    deliveryTime: "25-35 min",
    deliveryFee: 2.50,
    minOrder: 15.00,
    address: "55 Dragon Gate Way, Chinatown",
    phone: "+1 (555) 901-2345",
    imageUrl: "https://images.unsplash.com/photo-1541696432-82c6da8ce7bf?auto=format&fit=crop&w=600&q=80",
    isOpen: true,
    isFeatured: false,
    promo: "10% OFF ORDERS OVER $25",
    menu: [
      {
        id: 801,
        name: "Szechuan Kung Pao Chicken",
        description: "Wok-tossed chicken chunks with fiery chili peppers, crunchy peanuts, bell peppers, and scallions.",
        price: 14.50,
        category: "mains",
        isVeg: false,
        imageUrl: "https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&fit=crop&w=500&q=80",
        isAvailable: true,
        isPopular: true
      },
      {
        id: 802,
        name: "Steamed Crystal Shrimp Dim Sum (4 pcs)",
        description: "Delicate translucent wheat wrappers packed with seasoned tiger shrimp and bamboo shoots.",
        price: 8.99,
        category: "appetizers",
        isVeg: false,
        imageUrl: "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=500&q=80",
        isAvailable: true,
        isPopular: true
      }
    ]
  },
 {
  id: 9,
  name: "Hotel Sangam",
  cuisine: "Indian • Biryani • North Indian",
  category: "biryani",
  rating: 4.5,
  reviewsCount: 120,
  deliveryTime: "25-35 min",
  deliveryFee: 30.00,
  minOrder: 150.00,
  address: "Cineplex, Bhopal",
  phone: "9877894523",
  imageUrl: "images/restaurants/hotel-sangam.jpg",
  isOpen: true,
  isFeatured: true,
  promo: "30% OFF",
  menu: [
    {
      id: 901,
      name: "Chicken Biryani",
      description: "Aromatic basmati rice with tender chicken and spices.",
      price: 220,
      category: "biryani",
      isVeg: false,
      imageUrl: "images/chicken-biryani.jpg",
      isAvailable: true,
      isPopular: true
    },
    {
      id: 902,
      name: "Butter Chicken",
      description: "Creamy tomato-based chicken curry.",
      price: 240,
      category: "main-course",
      isVeg: false,
      imageUrl: "images/butter-chicken.jpg",
      isAvailable: true,
      isPopular: true
    },
    {
      id: 903,
      name: "Paneer Butter Masala",
      description: "Soft paneer cooked in a rich creamy gravy.",
      price: 200,
      category: "main-course",
      isVeg: true,
      imageUrl: "images/paneer-butter-masala.jpg",
      isAvailable: true,
      isPopular: false
    },
    {
      id: 904,
      name: "Garlic Naan",
      description: "Soft naan topped with garlic and butter.",
      price: 60,
      category: "breads",
      isVeg: true,
      imageUrl: "images/garlic-naan.jpg",
      isAvailable: true,
      isPopular: false
    },
    {
      id: 905,
      name: "Veg Fried Rice",
      description: "Fragrant rice tossed with fresh vegetables.",
      price: 160,
      category: "rice",
      isVeg: true,
      imageUrl: "images/veg-fried-rice.jpg",
      isAvailable: true,
      isPopular: false
    }
  ]
},
{
  id: 10,
  name: "Scoop & Swirl",
  cuisine: "Ice Cream • Desserts",
  category: "desserts",
  rating: 4.8,
  reviewsCount: 245,
  deliveryTime: "15-25 min",
  deliveryFee: 20.00,
  minOrder: 100.00,
  address: "Connaught Place, New Delhi",
  phone: "6789784510",
  imageUrl: "images/restaurant/Scoop & Swirl.jpg",
  isOpen: true,
  isFeatured: true,
  promo: "Flat 40% OFF",
  menu: [
    {
      id: 1001,
      name: "Vanilla Dream",
      description: "Smooth and creamy classic vanilla ice cream.",
      price: 80,
      category: "ice-cream",
      isVeg: true,
      imageUrl: "images/Vanilla Dream.jpg",
      isAvailable: true,
      isPopular: true
    },
    {
      id: 1002,
      name: "Chocolate Fudge",
      description: "Rich chocolate ice cream with delicious fudge swirls.",
      price: 150,
      category: "ice-cream",
      isVeg: true,
      imageUrl: "images/Chocolate Fudge.jpg",
      isAvailable: true,
      isPopular: true
    },
    {
      id: 1003,
      name: "Strawberry Bliss",
      description: "Creamy strawberry ice cream made with fruity goodness.",
      price: 100,
      category: "ice-cream",
      isVeg: true,
      imageUrl: "images/Strawberry Bliss.jpg",
      isAvailable: true,
      isPopular: true
    },
    {
      id: 1004,
      name: "Butterscotch Crunch",
      description: "Butterscotch ice cream topped with crunchy caramel pieces.",
      price: 110,
      category: "ice-cream",
      isVeg: true,
      imageUrl: "images/Butterscotch Crunch.jpg",
      isAvailable: true,
      isPopular: true
    },
    {
      id: 1005,
      name: "Mango Magic",
      description: "Refreshing creamy mango ice cream with real mango flavor.",
      price: 110,
      category: "ice-cream",
      isVeg: true,
      imageUrl: "images/Mango Magic.jpg",
      isAvailable: true,
      isPopular: true
    },
    {
      id: 1006,
      name: "Cookies & Cream",
      description: "Creamy vanilla ice cream loaded with crunchy cookie pieces.",
      price: 120,
      category: "ice-cream",
      isVeg: true,
      imageUrl: "images/Cookies & Cream.jpg",
      isAvailable: true,
      isPopular: false
    },
    
    {
      id: 1007,
      name: "Chocolate Brownie Sundae",
      description: "Chocolate ice cream served with brownie pieces and chocolate sauce.",
      price: 160,
      category: "sundae",
      isVeg: true,
      imageUrl: "images/Chocolate Brownie Sundae.jpg",
      isAvailable: true,
      isPopular: true
    },
    {
      id: 1008,
      name: "Cold Coffee Frappe",
      description: "Chilled creamy coffee frappe topped with whipped cream.",
      price: 140,
      category: "beverages",
      isVeg: true,
      imageUrl: "images/Cold Coffee Frappe.jpg",
      isAvailable: true,
      isPopular: false
    },
    { id: 1009,
      name: "Pistachio Delight",
      description: "Creamy pistachio ice cream with nuts",
      price: 130,
      category: "ice-cream",
      isVeg: true,
      imageUrl: "images/pistachio-delight.jpg",
      isAvailable: true,
      isPopular: false
    }
  ]
},
{
    id: 11,
    name: "South Spice Kitchen",
    cuisine: "South Indian",
    category: "South Indian",
    rating: 4.6,
    reviewsCount: 186,
    deliveryTime: "20-30 min",
    deliveryFee: 25.00,
    minOrder: 150.00,
    address: "Salt Lake, Kolkata",
    phone: "8900243710",
    imageUrl: "images/restaurants/Chennai.jpg",
    isOpen: true,
    isFeatured: true,
    promo: "20% OFF",

    menu: [
        {
            id: 1101,
            name: "Idli Sambar",
            description: "Soft steamed idlis served with sambar and chutney.",
            price: 90,
            category: "breakfast",
            isVeg: true,
            isAvailable: true,
            isPopular: true,
            imageUrl: "images/Idli Sambar.jpg"
        },

        {
            id: 1102,
            name: "Medu Vada",
            description: "Crispy South Indian lentil fritters served with sambar and chutney.",
            price: 100,
            category: "breakfast",
            isVeg: true,
            isAvailable: true,
            isPopular: true,
            imageUrl: "images/Medu Vada.jpg"
        },

        {
            id: 1103,
            name: "Plain Dosa",
            description: "Crispy traditional dosa served with sambar and coconut chutney.",
            price: 100,
            category: "dosa",
            isVeg: true,
            isAvailable: true,
            isPopular: false,
            imageUrl: "images/Plain Dosa.jpg"
        },

        {
            id: 1104,
            name: "Masala Dosa",
            description: "Crispy dosa filled with seasoned potato masala.",
            price: 140,
            category: "dosa",
            isVeg: true,
            isAvailable: true,
            isPopular: true,
            imageUrl: "images/Masala Dosa.jpg"
        },

        {
            id: 1105,
            name: "Mysore Masala Dosa",
            description: "Spicy Mysore-style dosa filled with potato masala.",
            price: 160,
            category: "dosa",
            isVeg: true,
            isAvailable: true,
            isPopular: true,
            imageUrl: "images/Mysore Masala Dosa.jpg"
        },

        {
            id: 1106,
            name: "Ghee Roast Dosa",
            description: "Thin crispy dosa roasted with aromatic ghee.",
            price: 170,
            category: "dosa",
            isVeg: true,
            isAvailable: true,
            isPopular: true,
            imageUrl: "images/Ghee Roast Dosa.jpg"
        },

        {
            id: 1107,
            name: "Onion Uttapam",
            description: "Soft uttapam topped with fresh onions and herbs.",
            price: 130,
            category: "uttapam",
            isVeg: true,
            isAvailable: true,
            isPopular: false,
            imageUrl: "images/Onion Uttapam.jpg"
        },

        {
            id: 1108,
            name: "Vegetable Uttapam",
            description: "Thick uttapam topped with fresh mixed vegetables.",
            price: 150,
            category: "uttapam",
            isVeg: true,
            isAvailable: true,
            isPopular: true,
            imageUrl: "images/Vegetable Uttapam.jpg"
        },

        {
            id: 1109,
            name: "Rava Dosa",
            description: "Thin and crispy dosa made with semolina batter.",
            price: 140,
            category: "dosa",
            isVeg: true,
            isAvailable: true,
            isPopular: false,
            imageUrl: "images/Rava Dosa.jpg"
        },

        {
            id: 1110,
            name: "Pongal",
            description: "Traditional South Indian rice and lentil dish with mild spices.",
            price: 120,
            category: "rice",
            isVeg: true,
            isAvailable: true,
            isPopular: false,
            imageUrl: "images/Pongal.jpg"
        },

        {
            id: 1111,
            name: "Lemon Rice",
            description: "Fluffy rice tossed with lemon, peanuts and South Indian spices.",
            price: 130,
            category: "rice",
            isVeg: true,
            isAvailable: true,
            isPopular: false,
            imageUrl: "images/Lemon Rice.jpg"
        },

        {
            id: 1112,
            name: "Curd Rice",
            description: "Creamy rice mixed with seasoned yogurt.",
            price: 120,
            category: "rice",
            isVeg: true,
            isAvailable: true,
            isPopular: false,
            imageUrl: "images/Curd Rice.jpg"
        },

        {
            id: 1113,
            name: "Mini South Indian Thali",
            description: "Complete South Indian meal with rice, vegetables, sambar, rasam and curd.",
            price: 220,
            category: "thali",
            isVeg: true,
            isAvailable: true,
            isPopular: true,
            imageUrl: "images/Mini Thali.jpg"
        },

        {
            id: 1114,
            name: "Filter Coffee",
            description: "Traditional South Indian filter coffee.",
            price: 70,
            category: "beverages",
            isVeg: true,
            isAvailable: true,
            isPopular: true,
            imageUrl: "images/Filter Coffee.jpg"
        },

        {
            id: 1115,
            name: "Payasam",
            description: "Traditional creamy South Indian sweet dessert.",
            price: 90,
            category: "dessert",
            isVeg: true,
            isAvailable: true,
            isPopular: false,
            imageUrl: "images/Payasam.jpg"
        }
    ]
},

];
let RESTAURANTS = [];

const RESTAURANT_API_URL = "http://localhost:5000/api/restaurants";

async function loadRestaurants() {
  try {
    const response = await fetch(RESTAURANT_API_URL);

    if (!response.ok) {
      throw new Error("Failed to load restaurants");
    }

    const data = await response.json();

    console.log("STATIC RESTAURANTS:", STATIC_RESTAURANTS);
console.log(
    "HOTEL SANGAM STATIC:",
    STATIC_RESTAURANTS.find(r => Number(r.id) === 9)
);

    RESTAURANTS = data.restaurants.map(dbRestaurant => {
      const staticRestaurant = STATIC_RESTAURANTS.find(
    r => Number(r.id) === Number(dbRestaurant.id)
);

      return {
        ...dbRestaurant,
        id: Number(dbRestaurant.id),
        rating: Number(dbRestaurant.rating),
        reviewsCount: Number(dbRestaurant.reviewsCount),
        deliveryFee: Number(dbRestaurant.deliveryFee),
        minOrder: Number(dbRestaurant.minOrder),
        isOpen: Boolean(dbRestaurant.isOpen),
        isFeatured: Boolean(dbRestaurant.isFeatured),

        // Keep the existing menu data
       // menu: staticRestaurant ? staticRestaurant.menu : []
       menu: staticRestaurant ? staticRestaurant.menu : []
      };
    });

    console.log("Restaurants loaded from MySQL:", RESTAURANTS);

    return RESTAURANTS;

  } catch (error) {
    console.error("Failed to load restaurants:", error);

    // Fallback to existing static data
    RESTAURANTS = STATIC_RESTAURANTS;

    return RESTAURANTS;
  }
}
/*async function loadRestaurantMenuFromBackend(id) {
    try {
        const response = await fetch(
            `${RESTAURANT_API_URL}/${id}`
        );

        if (!response.ok) {
            throw new Error("Failed to load restaurant menu");
        }

        const data = await response.json();

        const backendRestaurant = data.restaurant;

        if (
            backendRestaurant.menu &&
            backendRestaurant.menu.length > 0
        ) {
            return backendRestaurant.menu.map(item => ({
                ...item,
                id: Number(item.id),
                price: Number(item.price || 0),
                isVeg: Boolean(item.isVeg),
                isAvailable: Boolean(item.isAvailable),
                isPopular: Boolean(item.isPopular)
            }));
        }

        return null;

    } catch (error) {
        console.error(
            "Failed to load restaurant menu from backend:",
            error
        );

        return null;
    }
}*/
async function loadRestaurantMenuFromBackend(id) {
    try {
        const response = await fetch(
            `${RESTAURANT_API_URL}/${id}`
        );

        if (!response.ok) {
            throw new Error("Failed to load restaurant menu");
        }

        const data = await response.json();

        const backendRestaurant = data.restaurant;

        if (
            backendRestaurant.menu &&
            backendRestaurant.menu.length > 0
        ) {
            // Get the existing static restaurant
            const staticRestaurant = STATIC_RESTAURANTS.find(
                r => Number(r.id) === Number(id)
            );

            const staticMenu = staticRestaurant
                ? staticRestaurant.menu
                : [];

            return backendRestaurant.menu.map(item => {
                // Find matching item in the old static menu
                const staticItem = staticMenu.find(
                    m =>
                        Number(m.id) === Number(item.id) ||
                        m.name === item.name
                );

                return {
                    ...item,

                    id: Number(item.id),
                    price: Number(item.price || 0),
                    isVeg: Boolean(item.isVeg),
                    isAvailable: Boolean(item.isAvailable),
                    isPopular: Boolean(item.isPopular),

                    // Keep image from database if available.
                    // Otherwise use the existing static image.
                    imageUrl:
                        item.imageUrl ||
                        (staticItem ? staticItem.imageUrl : "")
                };
            });
        }

        return null;

    } catch (error) {
        console.error(
            "Failed to load restaurant menu from backend:",
            error
        );

        return null;
    }
}
// Data Access API
function getAllRestaurants() {
  return RESTAURANTS;
}

function getRestaurantById(id) {
  const numId = parseInt(id, 10);
  return RESTAURANTS.find(r => r.id === numId) || null;
}

function getCategories() {
  return CATEGORIES;
}

function searchRestaurants(query = '', category = '', sortBy = 'recommended') {
  let results = [...RESTAURANTS];

  if (category && category !== 'all') {
    results = results.filter(r => r.category.toLowerCase() === category.toLowerCase());
  }

  if (query && query.trim() !== '') {
    const q = query.trim().toLowerCase();
    results = results.filter(r => 
      r.name.toLowerCase().includes(q) ||
      r.cuisine.toLowerCase().includes(q) ||
      r.menu.some(m => m.name.toLowerCase().includes(q) || m.description.toLowerCase().includes(q))
    );
  }

  if (sortBy === 'rating') {
    results.sort((a, b) => b.rating - a.rating);
  } else if (sortBy === 'delivery') {
    results.sort((a, b) => parseInt(a.deliveryTime) - parseInt(b.deliveryTime));
  } else if (sortBy === 'fee') {
    results.sort((a, b) => a.deliveryFee - b.deliveryFee);
  }

  return results;
}

function getPopularDishes() {
  const popular = [];
  RESTAURANTS.forEach(r => {
    r.menu.forEach(item => {
      if (item.isPopular) {
        popular.push({
          ...item,
          restaurantId: r.id,
          restaurantName: r.name
        });
      }
    });
  });
  return popular.slice(0, 8);
}
