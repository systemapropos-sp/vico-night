import { getDb } from "../api/queries/connection";
import { categories, products } from "./schema";

async function seed() {
  const db = getDb();

  // Insert categories
  const cats = await db.insert(categories).values([
    { name: "Burgers", slug: "burgers", sortOrder: 1 },
    { name: "Hot Dogs", slug: "hot-dogs", sortOrder: 2 },
    { name: "Wings", slug: "wings", sortOrder: 3 },
    { name: "Sides & Fries", slug: "sides", sortOrder: 4 },
    { name: "Drinks", slug: "drinks", sortOrder: 5 },
    { name: "Desserts", slug: "desserts", sortOrder: 6 },
  ]).$returningId();

  // Insert products
  await db.insert(products).values([
    // Burgers
    {
      name: "Classic Smash Burger",
      description: "Double smashed beef patties, American cheese, pickles, onions, special sauce on toasted brioche bun.",
      price: "9.99",
      imageUrl: "/food/burger-classic.jpg",
      categoryId: cats[0].id,
      isPopular: true,
      spiceLevel: 0,
    },
    {
      name: "Bacon BBQ Burger",
      description: "Beef patty, crispy bacon, cheddar cheese, BBQ sauce, onion rings on brioche bun.",
      price: "11.99",
      imageUrl: "/food/burger-bbq.jpg",
      categoryId: cats[0].id,
      isPopular: true,
      spiceLevel: 0,
    },
    {
      name: "Spicy Jalapeño Burger",
      description: "Beef patty, pepper jack cheese, fresh jalapeños, chipotle mayo, lettuce, tomato.",
      price: "11.49",
      imageUrl: "/food/burger-spicy.jpg",
      categoryId: cats[0].id,
      isPopular: false,
      spiceLevel: 2,
    },
    {
      name: "Mushroom Swiss Burger",
      description: "Beef patty, sautéed mushrooms, Swiss cheese, truffle aioli on brioche bun.",
      price: "12.49",
      imageUrl: "/food/burger-mushroom.jpg",
      categoryId: cats[0].id,
      isPopular: false,
      spiceLevel: 0,
    },
    // Hot Dogs
    {
      name: "Chicago Style Dog",
      description: "All-beef frank, yellow mustard, relish, onions, sport peppers, tomato, pickle spear, celery salt on poppy seed bun.",
      price: "7.99",
      imageUrl: "/food/hotdog-chicago.jpg",
      categoryId: cats[1].id,
      isPopular: true,
      spiceLevel: 1,
    },
    {
      name: "Chili Cheese Dog",
      description: "All-beef frank, homemade chili, shredded cheddar cheese, diced onions on toasted bun.",
      price: "8.49",
      imageUrl: "/food/hotdog-chili.jpg",
      categoryId: cats[1].id,
      isPopular: true,
      spiceLevel: 1,
    },
    {
      name: "Bacon Wrapped Dog",
      description: "Bacon-wrapped all-beef frank, grilled onions, chipotle mayo, jalapeños on toasted bun.",
      price: "9.49",
      imageUrl: "/food/hotdog-bacon.jpg",
      categoryId: cats[1].id,
      isPopular: false,
      spiceLevel: 2,
    },
    // Wings
    {
      name: "Buffalo Wings (8pc)",
      description: "Crispy fried wings tossed in classic buffalo sauce. Served with ranch or blue cheese dip.",
      price: "10.99",
      imageUrl: "/food/wings-buffalo.jpg",
      categoryId: cats[2].id,
      isPopular: true,
      spiceLevel: 1,
    },
    {
      name: "Honey BBQ Wings (8pc)",
      description: "Crispy wings glazed with sweet honey BBQ sauce. Served with ranch dip.",
      price: "10.99",
      imageUrl: "/food/wings-bbq.jpg",
      categoryId: cats[2].id,
      isPopular: true,
      spiceLevel: 0,
    },
    {
      name: "Mango Habanero Wings (8pc)",
      description: "Crispy wings tossed in mango habanero glaze. Sweet heat! Served with ranch dip.",
      price: "11.49",
      imageUrl: "/food/wings-mango.jpg",
      categoryId: cats[2].id,
      isPopular: false,
      spiceLevel: 3,
    },
    {
      name: "Garlic Parmesan Wings (8pc)",
      description: "Crispy wings tossed in garlic butter and parmesan. Served with ranch dip.",
      price: "11.49",
      imageUrl: "/food/wings-garlic.jpg",
      categoryId: cats[2].id,
      isPopular: false,
      spiceLevel: 0,
    },
    // Sides
    {
      name: "Loaded Fries",
      description: "Crispy fries topped with cheese sauce, bacon bits, green onions, and ranch drizzle.",
      price: "6.99",
      imageUrl: "/food/fries-loaded.jpg",
      categoryId: cats[3].id,
      isPopular: true,
      spiceLevel: 0,
    },
    {
      name: "Truffle Fries",
      description: "Crispy fries tossed with truffle oil, parmesan cheese, and fresh parsley.",
      price: "7.49",
      imageUrl: "/food/fries-truffle.jpg",
      categoryId: cats[3].id,
      isPopular: false,
      spiceLevel: 0,
    },
    {
      name: "Onion Rings",
      description: "Hand-breaded onion rings, golden fried. Served with chipotle ranch.",
      price: "5.99",
      imageUrl: "/food/onion-rings.jpg",
      categoryId: cats[3].id,
      isPopular: false,
      spiceLevel: 0,
    },
    // Drinks
    {
      name: "Craft Soda",
      description: "Selection of premium craft sodas. Ask for available flavors.",
      price: "2.99",
      imageUrl: "/food/soda-craft.jpg",
      categoryId: cats[4].id,
      isPopular: false,
      spiceLevel: 0,
    },
    {
      name: "Fresh Lemonade",
      description: "House-made lemonade with fresh squeezed lemons and pure cane sugar.",
      price: "3.49",
      imageUrl: "/food/lemonade.jpg",
      categoryId: cats[4].id,
      isPopular: true,
      spiceLevel: 0,
    },
    {
      name: "Iced Tea",
      description: "Fresh brewed black iced tea. Sweetened or unsweetened.",
      price: "2.99",
      imageUrl: "/food/iced-tea.jpg",
      categoryId: cats[4].id,
      isPopular: false,
      spiceLevel: 0,
    },
    // Desserts
    {
      name: "Churros (4pc)",
      description: "Warm cinnamon sugar churros with chocolate dipping sauce.",
      price: "5.49",
      imageUrl: "/food/churros.jpg",
      categoryId: cats[5].id,
      isPopular: true,
      spiceLevel: 0,
    },
    {
      name: "Brownie Sundae",
      description: "Warm chocolate brownie topped with vanilla ice cream, whipped cream, and chocolate drizzle.",
      price: "6.99",
      imageUrl: "/food/brownie-sundae.jpg",
      categoryId: cats[5].id,
      isPopular: true,
      spiceLevel: 0,
    },
  ]);

  console.log("✅ Seed complete: 6 categories + 19 products");
}

seed().catch(console.error);
