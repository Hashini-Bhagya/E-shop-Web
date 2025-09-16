

const productContent = [
    // Best Selling Category
    {
        id: 1,
        title: "Elegant Lily Bouquet",
        price: 59.99,
        category: "Best Selling",
        description: "A beautiful bouquet of fresh lilies, perfect for any occasion.",
        image: "/public/flowers/lily-bouquet.png"
    },
    {
        id: 2,
        title: "Premium Rose Collection",
        price: 69.99,
        category: "Best Selling",
        description: "A dozen premium roses in various colors, expertly arranged.",
        image: "/public/flowers/premium-roses.jpeg"
    },
    {
        id: 3,
        title: "Vibrant Gerbera Arrangement",
        price: 49.99,
        category: "Best Selling",
        description: "Bright and cheerful gerberas to brighten anyone's day.",
        image: "/public/flowers/gerbera-arrangement.jpeg"
    },
    {
        id: 4,
        title: "Chrysanthemum Delight",
        price: 45.99,
        category: "Best Selling",
        description: "A lovely arrangement of chrysanthemums in various colors.",
        image: "/public/flowers/chrysanthemum-delight.jpeg"
    },
    {
        id: 5,
        title: "Mixed Flower Bouquet",
        price: 55.99,
        category: "Best Selling",
        description: "A stunning mix of our best-selling flowers, perfect for any occasion.",
        image: "/public/flowers/mixed-bouquet.jpeg"
    },
    
    // Birthday Category - For Mom
    {
        id: 6,
        title: "Mom's Favorite Flowers",
        price: 64.99,
        category: "Birthday",
        description: "A special arrangement curated just for mom's birthday.",
        image: "/public/flowers/mom-birthday.jpeg"
    },
    {
        id: 7,
        title: "Elegant Pink Roses for Mom",
        price: 59.99,
        category: "Birthday",
        description: "Pink roses, mom's favorite, arranged with delicate filler flowers.",
        image: "/public/flowers/pink-roses-mom.jpeg"
    },
    {
        id: 8,
        title: "Mom's Garden Bouquet",
        price: 69.99,
        category: "Birthday",
        description: "A garden-style bouquet with mom's favorite seasonal flowers.",
        image: "/public/flowers/mom-garden.jpeg"
    },
    {
        id: 9,
        title: "Orchid Arrangement for Mom",
        price: 74.99,
        category: "Birthday",
        description: "Elegant orchids, a sophisticated birthday gift for mom.",
        image: "/public/flowers/orchid-mom.jpeg"
    },
    {
        id: 10,
        title: "Sunshine Bouquet for Mom",
        price: 54.99,
        category: "Birthday",
        description: "Bright yellow flowers to bring sunshine to mom's special day.",
        image: "/public/flowers/sunshine-mom.jpeg"
    },
    
    // Continue adding more products for each category...
    
    // Birthday - For Dad
    {
        id: 11,
        title: "Masculine Floral Arrangement",
        price: 59.99,
        category: "Birthday",
        description: "A strong, masculine arrangement perfect for dad's birthday.",
        image: "/public/flowers/dad-arrangement.jpeg"
    },
    {
        id: 12,
        title: "Succulent Garden for Dad",
        price: 49.99,
        category: "Birthday",
        description: "A low-maintenance succulent garden, ideal for dad.",
        image: "/public/flowers/succulent-dad.jpeg"
    },
    {
        id: 13,
        title: "Bold Tropical Arrangement",
        price: 64.99,
        category: "Birthday",
        description: "A bold arrangement with tropical flowers for dad's special day.",
        image: "/public/flowers/tropical-dad.jpeg"
    },
    {
        id: 14,
        title: "Classy White Orchids for Dad",
        price: 69.99,
        category: "Birthday",
        description: "Elegant white orchids in a modern pot, perfect for dad.",
        image: "/public/flowers/orchids-dad.jpeg"
    },
    
    
    // Continue with other categories (For Her, For Him, For Friend, For Kids)...
    
    // Occasion - Birthday
    {
        id: 16,
        title: "Birthday Celebration Bouquet",
        price: 59.99,
        category: "Occasion",
        description: "A vibrant bouquet perfect for birthday celebrations.",
        image: "/public/flowers/birthday-bouquet.jpeg"
    },
    {
        id: 17,
        title: "Colorful Birthday Arrangement",
        price: 64.99,
        category: "Occasion",
        description: "A mix of colorful flowers to celebrate someone's special day.",
        image: "/public/flowers/colorful-birthday.jpeg"
    },
    {
        id: 18,
        title: "Birthday Rose Collection",
        price: 69.99,
        category: "Occasion",
        description: "A luxurious collection of roses for a birthday celebration.",
        image: "/public/flowers/birthday-roses.jpeg"
    },
    {
        id: 19,
        title: "Fun Birthday Surprise",
        price: 54.99,
        category: "Occasion",
        description: "A fun and playful arrangement for a birthday surprise.",
        image: "/public/flowers/fun-birthday.jpeg"
    },
    {
        id: 20,
        title: "Elegant Birthday Centerpiece",
        price: 79.99,
        category: "Occasion",
        description: "An elegant floral centerpiece for a birthday party table.",
        image: "/public/flowers/birthday-centerpiece.jpeg"
    },
    
    // Continue with other occasions (Love & Romance, Anniversary, etc.)...
    
    // Flower Type - Chrysanthemums
    {
        id: 21,
        title: "White Chrysanthemum Bouquet",
        price: 44.99,
        category: "Flower Type",
        description: "A beautiful bouquet of pure white chrysanthemums.",
        image: "/public/flowers/white-chrysanthemum.jpeg"
    },
    {
        id: 22,
        title: "Colorful Chrysanthemum Mix",
        price: 49.99,
        category: "Flower Type",
        description: "A vibrant mix of colorful chrysanthemums.",
        image: "/public/flowers/colorful-chrysanthemum.jpeg"
    },
    {
        id: 23,
        title: "Pink Chrysanthemum Arrangement",
        price: 47.99,
        category: "Flower Type",
        description: "A delicate arrangement of pink chrysanthemums.",
        image: "/public/flowers/pink-chrysanthemum.jpeg"
    },
    {
        id: 24,
        title: "Yellow Chrysanthemum Sunshine",
        price: 45.99,
        category: "Flower Type",
        description: "Bright yellow chrysanthemums to bring sunshine to any room.",
        image: "/public/flowers/yellow-chrysanthemum.jpeg"
    },
    {
        id: 25,
        title: "Purple Chrysanthemum Elegance",
        price: 52.99,
        category: "Flower Type",
        description: "Elegant purple chrysanthemums in a stylish vase.",
        image: "/public/flowers/purple-chrysanthemum.jpeg"
    },
    
    // Continue with other flower types (Roses, Gerbera, Mix, Lilies)...
    
    // Flower Colour - Pink
    {
        id: 26,
        title: "Pink Blossom Bouquet",
        price: 54.99,
        category: "Flower Colour",
        description: "A beautiful assortment of pink flowers in various shades.",
        image: "/public/flowers/pink-blossom.jpeg"
    },
    {
        id: 27,
        title: "Soft Pink Rose Arrangement",
        price: 59.99,
        category: "Flower Colour",
        description: "Delicate soft pink roses arranged with complementary flowers.",
        image: "/public/flowers/soft-pink-roses.jpeg"
    },
    {
        id: 28,
        title: "Pink Peony Paradise",
        price: 64.99,
        category: "Flower Colour",
        description: "A luxurious arrangement featuring beautiful pink peonies.",
        image: "/public/flowers/pink-peonies.jpeg"
    },
    {
        id: 29,
        title: "Pink Tulip Elegance",
        price: 49.99,
        category: "Flower Colour",
        description: "Elegant pink tulips arranged in a modern vase.",
        image: "/public/flowers/pink-tulips.jpeg"
    },
    {
        id: 30,
        title: "Pink Carnation Delight",
        price: 44.99,
        category: "Flower Colour",
        description: "A delightful arrangement of pink carnations.",
        image: "/public/flowers/pink-carnations.jpeg"
    }
    
    // Continue with other color categories (Red, White, Yellow)...
];



export default productContent;