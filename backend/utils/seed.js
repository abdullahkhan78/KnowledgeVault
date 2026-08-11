const dotenv = require("dotenv");
dotenv.config();

const connectDB = require("../config/db");
const User = require("../models/User");
const Category = require("../models/Category");
const Author = require("../models/Author");

const seed = async () => {
  await connectDB();

  console.log("🌱 Seeding Knowledge Vault database...");

  // Create default admin if not exists
  const adminEmail = "admin@knowledgevault.com";
  let admin = await User.findOne({ email: adminEmail });
  if (!admin) {
    admin = await User.create({
      name: "Hamza Khan",
      email: adminEmail,
      password: "Admin@123",
      role: "admin",
      isVerified: true,
      plan: "premium",
    });
    console.log(`✅ Admin created -> email: ${adminEmail} | password: Admin@123`);
  } else {
    console.log("ℹ️  Admin already exists, skipping");
  }

  // Seed default categories
  const categories = [
    { name: "Computer Science", icon: "💻", description: "Programming, algorithms, and CS fundamentals" },
    { name: "Cyber Security", icon: "🛡️", description: "Ethical hacking, network security, and threat analysis" },
    { name: "Fiction", icon: "📖", description: "Novels and short stories" },
    { name: "Business", icon: "💼", description: "Entrepreneurship, management, and finance" },
    { name: "Science", icon: "🔬", description: "Physics, biology, chemistry, and beyond" },
    { name: "Self Help", icon: "🌱", description: "Personal growth and productivity" },
  ];

  for (const cat of categories) {
    const exists = await Category.findOne({ name: cat.name });
    if (!exists) {
      await Category.create(cat);
      console.log(`✅ Category created: ${cat.name}`);
    }
  }

  // Seed default authors
  const authors = [
    { name: "Robert C. Martin", bio: "Author of Clean Code and software craftsmanship advocate.", nationality: "USA" },
    { name: "Kevin Mitnick", bio: "Former hacker turned cybersecurity consultant and author.", nationality: "USA" },
    { name: "George Orwell", bio: "English novelist known for dystopian fiction.", nationality: "UK" },
  ];

  for (const author of authors) {
    const exists = await Author.findOne({ name: author.name });
    if (!exists) {
      await Author.create(author);
      console.log(`✅ Author created: ${author.name}`);
    }
  }

  console.log("🌱 Seeding complete!");
  process.exit(0);
};

seed().catch((err) => {
  console.error("❌ Seeding failed:", err);
  process.exit(1);
});
