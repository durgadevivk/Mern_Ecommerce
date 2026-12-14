
const products = [
  {
    name: "Smartphone",
    description: "A high-quality smartphone with a sleek design.",
    price: 699.99,
    category: "Electronics",
    image_url: "https://img.freepik.com/premium-photo/minimal-mobile-mockup-simple-effective-ui-displays_483861-155327.jpg",
    stock: 10,
    isActive: true
  },
  {
    name: "Office Chair",
    description: "Ergonomic office chair with lumbar support.",
    price: 3000.00,
    category: "Furniture",
    image_url: "https://img.zcdn.com.au/lf/50/hash/38182/20330879/4/Kalen%2BOffice%2BChair.jpg",
    stock: 10,
    isActive: true
  },
  {
    name: "Running Shoes",
    description: "Lightweight and comfortable running shoes.",
    price: 50000.00,
    category: "Footwear",
    image_url: "https://m.media-amazon.com/images/I/71W9pLQ+fLL._AC_UY1000_.jpg",
    stock: 10,
    isActive: true
  },
  {
    name: "Iphone 16 Pro Max",
    description: "A premium smartphone with advanced features.",
    price: 999.99,
    category: "Electronics",
    image_url: "https://www.apple.com/v/iphone-16-pro/d/images/overview/apple-intelligence/apple_intelligence_endframe__ksa4clua0duu_xlarge.jpg",
    stock: 10,
    isActive: true
  },
  {
    name: "Samsung Galaxy S24 Ultra",
    description: "A premium smartphone with cutting-edge technology.",
    price: 1199.99,
    category: "Electronics",
    image_url: "https://media.croma.com/image/upload/v1705640288/Croma%20Assets/Communication/Mobiles/Images/303838_oqpio4.png",
    stock: 10,
    isActive: true
  },
  {
    name: "OnePlus 12",
    description: "A powerful smartphone with a sleek design.",
    price: 899.99,
    category: "Electronics",
    image_url: "https://oasis.opstatics.com/content/dam/oasis/page/2023/cn/12/12-whtie.png",
    stock: 10,
    isActive: true
  },
  {
    name: "Nike Shoes",
    description: "Comfortable and stylish Nike running shoes.",
    price: 149.99,
    category: "Footwear",
    image_url: "https://rukminim2.flixcart.com/image/750/900/l432ikw0/shoe/j/b/4/-original-imagf257kkau7vt9.jpeg?q=20&crop=false",
    stock: 10,
    isActive: true
  },
  {
    name: "Adidas Shoes",
    description: "Premium Adidas shoes for sports and casual wear.",
    price: 129.99,
    category: "Footwear",
    image_url: "https://brand.assets.adidas.com/image/upload/f_auto,q_auto:best,fl_lossy/if_w_gt_1060,w_1060/shoes_women_tcc_d_234be42564.jpg",
    stock: 10,
    isActive: true
  },
  {
    name: "Nike Air Max",
    description: "Lightweight and durable shoes for running.",
    price: 179.99,
    category: "Footwear",
    image_url: "https://4.imimg.com/data4/LD/AL/MY-13802834/nike-air-max-2017-mens-black-orange-imported-sport-shoes.jpg",
    stock: 10,
    isActive: true
  },
  {
    name: "Adidas Ultraboost",
    description: "Comfortable and stylish running shoes.",
    price: 199.99,
    category: "Footwear",
    image_url: "https://images.asos-media.com/products/adidas-sportswear-ultraboost-10-running-trainers-in-black-and-white/204215096-2?$n_640w$&wid=513&fit=constrain",
    stock: 10,
    isActive: true
  },
  {
    name: "Puma RS-X",
    description: "Bold and vibrant sneakers for casual wear.",
    price: 129.99,
    category: "Footwear",
    image_url: "https://assets.myntassets.com/h_1440,q_100,w_1080/v1/assets/images/17350736/2022/4/19/fa280672-f64e-4abd-9ad3-11b0dc5a4cc21650350739399-Puma-Unisex-Casual-Shoes-371650350739121-1.jpg",
    stock: 10,
    isActive: true
  },
  {
    name: "Hanes Cotton Tee",
    description: "Classic white cotton T-shirt.",
    price: 19.99,
    category: "Clothing",
    image_url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQbNIeuKT38Fn_MxEhc5q6doox3F2Uzapzy7Q&s",
    stock: 10,
    isActive: true
  },
  {
    name: "Graphic T-Shirt",
    description: "Trendy graphic T-shirt for casual wear.",
    price: 29.99,
    category: "Clothing",
    image_url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTxxxP9KNXpfoKTe7Z-dWYXyurydSCcpdaLdA&s",
    stock: 10,
    isActive: true
  },
  {
    name: "Polo Ralph Lauren Tee",
    description: "Premium polo T-shirt with a sleek design.",
    price: 49.99,
    category: "Clothing",
    image_url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ2Swhe7j8ghFZrxRkNh0CqICg9nei2s1jCUQ&s",
    stock: 10,
    isActive: true
  },
  {
    name: "Casio G-Shock",
    description: "Rugged and durable sports watch.",
    price: 99.99,
    category: "Accessories",
    image_url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTRiQ25lHpv0wWQkoV4aUs2E0_EknWQhP4BSQ&s",
    stock: 10,
    isActive: true
  },
  {
    name: "Fossil Grant Chronograph",
    description: "Elegant leather-strap wristwatch.",
    price: 149.99,
    category: "Accessories",
    image_url: "https://fossil.scene7.com/is/image/FossilPartners/FS4813_main?$sfcc_fos_large$",
    stock: 10,
    isActive: true
  },
  {
    name: "Apple Watch Series 8",
    description: "The ultimate smartwatch with advanced features.",
    price: 399.99,
    category: "Accessories",
    image_url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQTOWOPk2_Oeuox7WIm5LbSXvQYYVOC95MedQ&s",
    stock: 10,
    isActive: true
  },
  {
    name: "Keyboard",
    description: "Mechanical Keyboard",
    price: 1500.00,
    category: "Electronics",
    image_url: "https://m.media-amazon.com/images/I/41AYMFqqf7L._SY300_SX300_QL70_FMwebp_.jpg",
    stock: 10,
    isActive: true
  },
  {
    name: "Stand",
    description: "Laptop Holder",
    price: 1500.00,
    category: "Furniture",
    image_url: "https://m.media-amazon.com/images/I/41fdaPWib+L._SY300_SX300_QL70_FMwebp_.jpg",
    stock: 10,
    isActive: true
  }
];

module.exports = products;
