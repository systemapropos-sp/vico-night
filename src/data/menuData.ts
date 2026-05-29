export interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  categoryId: number;
  isPopular: boolean;
  spiceLevel: number;
  isAvailable: boolean;
}

export interface MenuCategory {
  id: number;
  name: string;
  slug: string;
  sortOrder: number;
}

export const categories: MenuCategory[] = [
  { id: 1, name: "Burgers", slug: "burgers", sortOrder: 1 },
  { id: 2, name: "Hot Dogs", slug: "hot-dogs", sortOrder: 2 },
  { id: 3, name: "Wings", slug: "wings", sortOrder: 3 },
  { id: 4, name: "Sides & Fries", slug: "sides", sortOrder: 4 },
  { id: 5, name: "Drinks", slug: "drinks", sortOrder: 5 },
  { id: 6, name: "Desserts", slug: "desserts", sortOrder: 6 },
];

export const menuItems: MenuItem[] = [
  {
    id: 1, name: "Classic Smash Burger",
    description: "Double smashed beef patties, American cheese, pickles, onions, special sauce on toasted brioche bun.",
    price: 9.99, imageUrl: "/food/burger-classic.jpg", categoryId: 1, isPopular: true, spiceLevel: 0, isAvailable: true,
  },
  {
    id: 2, name: "Bacon BBQ Burger",
    description: "Beef patty, crispy bacon, cheddar cheese, BBQ sauce, onion rings on brioche bun.",
    price: 11.99, imageUrl: "/food/burger-bbq.jpg", categoryId: 1, isPopular: true, spiceLevel: 0, isAvailable: true,
  },
  {
    id: 3, name: "Spicy Jalapeno Burger",
    description: "Beef patty, pepper jack cheese, fresh jalapenos, chipotle mayo, lettuce, tomato.",
    price: 11.49, imageUrl: "/food/burger-spicy.jpg", categoryId: 1, isPopular: false, spiceLevel: 2, isAvailable: true,
  },
  {
    id: 4, name: "Mushroom Swiss Burger",
    description: "Beef patty, sauteed mushrooms, Swiss cheese, truffle aioli on brioche bun.",
    price: 12.49, imageUrl: "/food/burger-mushroom.jpg", categoryId: 1, isPopular: false, spiceLevel: 0, isAvailable: true,
  },
  {
    id: 5, name: "Chicago Style Dog",
    description: "All-beef frank, yellow mustard, relish, onions, sport peppers, tomato, pickle spear, celery salt on poppy seed bun.",
    price: 7.99, imageUrl: "/food/hotdog-chicago.jpg", categoryId: 2, isPopular: true, spiceLevel: 1, isAvailable: true,
  },
  {
    id: 6, name: "Chili Cheese Dog",
    description: "All-beef frank, homemade chili, shredded cheddar cheese, diced onions on toasted bun.",
    price: 8.49, imageUrl: "/food/hotdog-chili.jpg", categoryId: 2, isPopular: true, spiceLevel: 1, isAvailable: true,
  },
  {
    id: 7, name: "Bacon Wrapped Dog",
    description: "Bacon-wrapped all-beef frank, grilled onions, chipotle mayo, jalapenos on toasted bun.",
    price: 9.49, imageUrl: "/food/hotdog-bacon.jpg", categoryId: 2, isPopular: false, spiceLevel: 2, isAvailable: true,
  },
  {
    id: 8, name: "Buffalo Wings (8pc)",
    description: "Crispy fried wings tossed in classic buffalo sauce. Served with ranch or blue cheese dip.",
    price: 10.99, imageUrl: "/food/wings-buffalo.jpg", categoryId: 3, isPopular: true, spiceLevel: 1, isAvailable: true,
  },
  {
    id: 9, name: "Honey BBQ Wings (8pc)",
    description: "Crispy wings glazed with sweet honey BBQ sauce. Served with ranch dip.",
    price: 10.99, imageUrl: "/food/wings-bbq.jpg", categoryId: 3, isPopular: true, spiceLevel: 0, isAvailable: true,
  },
  {
    id: 10, name: "Mango Habanero Wings (8pc)",
    description: "Crispy wings tossed in mango habanero glaze. Sweet heat! Served with ranch dip.",
    price: 11.49, imageUrl: "/food/wings-mango.jpg", categoryId: 3, isPopular: false, spiceLevel: 3, isAvailable: true,
  },
  {
    id: 11, name: "Garlic Parmesan Wings (8pc)",
    description: "Crispy wings tossed in garlic butter and parmesan. Served with ranch dip.",
    price: 11.49, imageUrl: "/food/wings-garlic.jpg", categoryId: 3, isPopular: false, spiceLevel: 0, isAvailable: true,
  },
  {
    id: 12, name: "Loaded Fries",
    description: "Crispy fries topped with cheese sauce, bacon bits, green onions, and ranch drizzle.",
    price: 6.99, imageUrl: "/food/fries-loaded.jpg", categoryId: 4, isPopular: true, spiceLevel: 0, isAvailable: true,
  },
  {
    id: 13, name: "Truffle Fries",
    description: "Crispy fries tossed with truffle oil, parmesan cheese, and fresh parsley.",
    price: 7.49, imageUrl: "/food/fries-truffle.jpg", categoryId: 4, isPopular: false, spiceLevel: 0, isAvailable: true,
  },
  {
    id: 14, name: "Onion Rings",
    description: "Hand-breaded onion rings, golden fried. Served with chipotle ranch.",
    price: 5.99, imageUrl: "/food/onion-rings.jpg", categoryId: 4, isPopular: false, spiceLevel: 0, isAvailable: true,
  },
  {
    id: 15, name: "Craft Soda",
    description: "Selection of premium craft sodas. Ask for available flavors.",
    price: 2.99, imageUrl: "/food/soda-craft.jpg", categoryId: 5, isPopular: false, spiceLevel: 0, isAvailable: true,
  },
  {
    id: 16, name: "Fresh Lemonade",
    description: "House-made lemonade with fresh squeezed lemons and pure cane sugar.",
    price: 3.49, imageUrl: "/food/lemonade.jpg", categoryId: 5, isPopular: true, spiceLevel: 0, isAvailable: true,
  },
  {
    id: 17, name: "Iced Tea",
    description: "Fresh brewed black iced tea. Sweetened or unsweetened.",
    price: 2.99, imageUrl: "/food/iced-tea.jpg", categoryId: 5, isPopular: false, spiceLevel: 0, isAvailable: true,
  },
  {
    id: 18, name: "Churros (4pc)",
    description: "Warm cinnamon sugar churros with chocolate dipping sauce.",
    price: 5.49, imageUrl: "/food/churros.jpg", categoryId: 6, isPopular: true, spiceLevel: 0, isAvailable: true,
  },
  {
    id: 19, name: "Brownie Sundae",
    description: "Warm chocolate brownie topped with vanilla ice cream, whipped cream, and chocolate drizzle.",
    price: 6.99, imageUrl: "/food/brownie-sundae.jpg", categoryId: 6, isPopular: true, spiceLevel: 0, isAvailable: true,
  },
];
