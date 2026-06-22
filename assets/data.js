const ph = (label, bg = "f2eee7", fg = "5e524b", size = "900x1100") =>
  `https://placehold.co/${size}/${bg}/${fg}?text=${encodeURIComponent(label)}`;

const asset = (name) => `./assets/images/${name}`;

window.moonData = {
  navLinks: [
    { label: "Home", href: "index.html", page: "home" },
    { label: "Shop", href: "shop.html", page: "shop" },
    { label: "About", href: "about.html", page: "about" },
    { label: "Contact", href: "contact.html", page: "contact" },
  ],
  primaryLinks: [
    { label: "Home", href: "index.html" },
    { label: "Shop", href: "shop.html" },
    { label: "About", href: "about.html" },
    { label: "Contact", href: "contact.html" },
  ],
  quickLinks: [
    { label: "Blog", href: "blog.html" },
    { label: "Cart", href: "cart.html" },
    { label: "Checkout", href: "checkout.html" },
  ],
  homeCategories: [
    {
      title: "Tableware",
      image: asset("home-hero.jpg"),
      href: "shop.html",
    },
    {
      title: "Home Decor",
      image: asset("home-promo.jpg"),
      href: "shop.html",
    },
    {
      title: "Holiday",
      image: asset("home-promo.jpg"),
      href: "shop.html",
    },
    {
      title: "Collection",
      image: asset("home-hero.jpg"),
      href: "shop.html",
    },
  ],
  bestSellers: [
    {
      title: "Small Echo Ceramic Compote",
      price: "$49.00",
      image: asset("home-promo.jpg"),
      href: "product.html",
    },
    {
      title: "Marin White Vase 14\"",
      price: "$49.00",
      image: asset("home-hero.jpg"),
      href: "product.html",
    },
    {
      title: "Porcelain Dinner Plate",
      price: "$49.00",
      image: asset("home-hero.jpg"),
      href: "product.html",
    },
    {
      title: "Warick White Vase 20",
      price: "$49.00",
      image: asset("home-promo.jpg"),
      href: "product.html",
    },
    {
      title: "Rounded Dual Handled Vase",
      price: "$49.00",
      image: asset("home-hero.jpg"),
      href: "product.html",
    },
    {
      title: "Marin White Dinner Plate",
      price: "$49.00",
      image: asset("home-hero.jpg"),
      href: "product.html",
    },
    {
      title: "Tall Cream Ceramic Vase",
      price: "$49.00",
      image: asset("home-promo.jpg"),
      href: "product.html",
    },
    {
      title: "Luana Bowl",
      price: "$49.00",
      image: asset("home-hero.jpg"),
      href: "product.html",
    },
  ],
  newArrivals: [
    {
      title: "Ophelia Matte Natural Vase",
      price: "$70.00",
      image: asset("home-promo.jpg"),
      href: "product.html",
    },
    {
      title: "Marin White Dinner Plate",
      price: "$49.00",
      image: asset("home-hero.jpg"),
      href: "product.html",
    },
    {
      title: "Porcelain Dinner Plate",
      price: "$49.00",
      image: asset("home-hero.jpg"),
      href: "product.html",
    },
    {
      title: "Luana Bowl",
      price: "$49.00",
      image: asset("home-hero.jpg"),
      href: "product.html",
    },
  ],
  shopProducts: [
    {
      title: "Small Echo Ceramic Compote",
      price: "$49.00",
      image: asset("home-promo.jpg"),
      tag: "Dinnerware",
    },
    {
      title: "Porcelain Dinner Plate",
      price: "$49.00",
      image: asset("home-hero.jpg"),
      tag: "Ceramic",
    },
    {
      title: "Marin White Dinner Plate",
      price: "$49.00",
      image: asset("home-hero.jpg"),
      tag: "Dinnerware",
    },
    {
      title: "Tall Cream Ceramic Vase",
      price: "$49.00",
      image: asset("home-promo.jpg"),
      tag: "Decor Art",
    },
    {
      title: "Ophelia Matte Natural Vase",
      price: "$70.00",
      image: asset("home-promo.jpg"),
      tag: "Furniture",
    },
    {
      title: "Luana Bowl",
      price: "$49.00",
      image: asset("home-hero.jpg"),
      tag: "Ceramic",
    },
    {
      title: "Warick White Vase 20",
      price: "$49.00",
      image: asset("home-promo.jpg"),
      tag: "Home Decor",
    },
    {
      title: "Marin White Vase 14\"",
      price: "$49.00",
      image: asset("home-hero.jpg"),
      tag: "Furniture",
    },
    {
      title: "Rounded Dual Handled Vase",
      price: "$49.00",
      image: asset("home-promo.jpg"),
      tag: "Decor Art",
    },
  ],
  similarItems: [
    {
      title: "Porcelain Dinner Plate",
      price: "$48.00",
      image: asset("home-hero.jpg"),
    },
    {
      title: "Ophelia Matte Natural Vase",
      price: "$70.00",
      image: asset("home-promo.jpg"),
    },
    {
      title: "Porcelain Dinner Plate",
      price: "$48.00",
      image: asset("home-hero.jpg"),
    },
    {
      title: "Luana Bowl",
      price: "$58.00",
      image: asset("home-hero.jpg"),
    },
  ],
  blogPosts: [
    {
      title: "How Can I Use Ceramic When I Decorate?",
      excerpt: "A short guide to mixing texture, shape and soft color in everyday rooms.",
      category: "Interior",
      date: "Jan 24, 2024",
      image: asset("home-hero.jpg"),
    },
    {
      title: "The secrets to a Living Room set?",
      excerpt: "A calm layout for shelves, side tables and objects that tell a story.",
      category: "Design",
      date: "Jan 24, 2024",
      image: asset("home-promo.jpg"),
    },
    {
      title: "How to Style a Beautiful House",
      excerpt: "Layer ceramics, paper and wood to keep a home warm without clutter.",
      category: "Design",
      date: "Jan 24, 2024",
      image: asset("home-hero.jpg"),
    },
    {
      title: "Holiday Food Traditions With Moon Family",
      excerpt: "Set a table for slow meals, shared rituals and handmade serving pieces.",
      category: "Moon Diary",
      date: "Jan 24, 2024",
      image: asset("home-promo.jpg"),
    },
    {
      title: "Chocolate Clementine Cake Recipe",
      excerpt: "A seasonal dessert that feels right at home on a handmade ceramic plate.",
      category: "Recipe",
      date: "Jan 24, 2024",
      image: asset("home-promo.jpg"),
    },
  ],
  cartItems: [
    {
      title: "Porcelain Dinner Plate (27cm)",
      price: "$59.00",
      qty: 2,
      subtotal: "$118.00",
      image: asset("home-hero.jpg"),
    },
    {
      title: "Ophelia Matte Natural Vase",
      price: "$168.00",
      qty: 1,
      subtotal: "$168.00",
      image: asset("home-promo.jpg"),
    },
    {
      title: "Porcelain Dinner Plate",
      price: "$70.00",
      qty: 1,
      subtotal: "$70.00",
      image: asset("home-hero.jpg"),
    },
  ],
  checkoutItems: [
    { title: "Porcelain Dinner Plate (27cm)", price: "$59.00" },
    { title: "Luana Bowl", price: "$48.00" },
    { title: "Ophelia Matte Natural Vase", price: "$168.00" },
  ],
  contactInfo: [
    { label: "Office hours", value: "Monday - Friday: 10:00 am - 6:00 pm" },
    { label: "Email", value: "hello@moonceramics.com" },
    { label: "Phone", value: "+1 (213) 555-0188" },
    { label: "Location", value: "88 Market Street, San Francisco, CA" },
  ],
  aboutStats: [
    { value: "1950", label: "Founded" },
    { value: "24", label: "Craft partners" },
    { value: "12", label: "Collections" },
    { value: "48", label: "Signature pieces" },
  ],
  values: [
    {
      title: "Handmade",
      text: "Every piece is shaped with a slow, tactile process that keeps the surface calm and natural.",
    },
    {
      title: "Functional",
      text: "Our forms are made to live on the table, in the kitchen and in the everyday rhythm of the home.",
    },
    {
      title: "Timeless",
      text: "We design for longevity first, using restrained silhouettes and durable glazes.",
    },
  ],
  filters: {
    categories: ["Dinnerware", "Ceramic", "Furniture", "Decor Art", "Gift sets"],
    priceRanges: ["$0 - $50", "$50 - $80", "$80 - $100", "$100 - $200"],
    colors: ["#f0ede7", "#d4b7a4", "#c2d8df", "#8a9a82", "#5e6a78"],
    tags: ["Dinnerware", "Ceramic", "Furniture", "Decor Art", "Gift sets"],
  },
  footerColumns: [
    {
      title: "About us",
      links: [
        { label: "Mission", href: "about.html" },
        { label: "Our team", href: "about.html" },
        { label: "Awards", href: "about.html" },
        { label: "Testimonials", href: "about.html" },
        { label: "Privacy policy", href: "contact.html" },
      ],
    },
    {
      title: "Services",
      links: [
        { label: "Web design", href: "shop.html" },
        { label: "Web development", href: "shop.html" },
        { label: "Mobile design", href: "shop.html" },
        { label: "UI/UX design", href: "shop.html" },
        { label: "Branding design", href: "shop.html" },
      ],
    },
    {
      title: "Portfolio",
      links: [
        { label: "Corporate website", href: "shop.html" },
        { label: "E-commerce", href: "shop.html" },
        { label: "Mobile app", href: "contact.html" },
        { label: "Landing page", href: "blog.html" },
        { label: "UI/UX projects", href: "product.html" },
      ],
    },
  ],
};
