export type BlogPost = {
  id: string;
  category: string;
  color: "blue" | "green" | "orange" | "violet";
  title: string;
  description: string;
  date: string;
  readTime: string;
  image: string;
  imageAlt: string;
};

export const blogPosts: BlogPost[] = [
  {
    id: "small-tech-big-change",
    category: "Technology",
    color: "blue",
    title: "Small tech habits that make a big difference",
    description: "A few thoughtful changes to the way we use technology can make our days feel a little more focused.",
    date: "Dec 01, 2025",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=960&q=85",
    imageAlt: "Laptop and coffee on a sunlit wooden desk",
  },
  {
    id: "slow-weekend",
    category: "Lifestyle",
    color: "green",
    title: "The case for a slower kind of weekend",
    description: "Make a little room to pause, take the scenic route, and enjoy the things you usually rush past.",
    date: "Nov 28, 2025",
    readTime: "4 min read",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=960&q=85",
    imageAlt: "A winding road through rugged red mountain scenery",
  },
  {
    id: "breakfast-energy",
    category: "Wellness",
    color: "orange",
    title: "A brighter start: building a breakfast ritual",
    description: "Simple, nourishing ideas to make your first meal feel less like a rush and more like a reset.",
    date: "Nov 25, 2025",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=960&q=85",
    imageAlt: "A fresh and colorful salad bowl on a table",
  },
  {
    id: "keep-learning",
    category: "Learning",
    color: "violet",
    title: "Stay curious: the joy of learning something new",
    description: "You don't need a grand plan to grow. Start with one question and follow where it takes you.",
    date: "Nov 22, 2025",
    readTime: "3 min read",
    image: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=960&q=85",
    imageAlt: "A sunlit green valley stretching toward distant hills",
  },
];
