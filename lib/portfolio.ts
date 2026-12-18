export const navigation = [
  { id: "home", label: "Home" },
  { id: "work", label: "Work" },
  { id: "about", label: "About" },
  { id: "expertise", label: "Expertise" },
  { id: "contact", label: "Contact" },
] as const;

export const profile = {
  email: "cuong19012002@gmail.com",
  github: "https://github.com/NKCuongz1901",
  linkedin: "https://www.linkedin.com/in/nkhaccuong",
  facebook: "https://www.facebook.com/nkcuong1901/",
};

export const projects = [
  {
    title: "C’Mart — retail, simplified.",
    category: "Full-stack · Retail management",
    description: "Connecting inventory, billing and sales in one supermarket management application.",
    details: "A supermarket management system built around day-to-day store operations, bringing product inventory, billing and sales into a shared interface.",
    focus: "Management workflows, reusable interface components and frontend–backend integration.",
    stack: ["React", "Node.js", "JavaScript", "Ant Design"],
    live: "https://c-mart-shop-fe.vercel.app/",
    github: "https://github.com/NKCuongz1901/CMartShopFE",
    image: "/assets/work/thumb1.png",
    alt: "C’Mart supermarket management interface with product billing and inventory navigation",
    previewLabel: "C’Mart / management workspace",
    visualWord: "C’Mart",
    theme: "project-mint",
  },
  {
    title: "ChatApp",
    category: "Full-stack · Real-time messaging",
    description: "A space for conversations, from one-to-one messages to group chats and shared moments.",
    details: "A real-time messaging app with authentication, individual and group conversations, notifications and media sharing. React and Node.js connect through Socket.IO, with MongoDB for data storage.",
    focus: "Real-time communication, shared application state and responsive chat interfaces.",
    stack: ["React", "TypeScript", "Node.js", "Socket.IO", "MongoDB"],
    live: null,
    github: "https://github.com/NKCuongz1901/ChatAppFE",
    image: "/assets/work/thumb2.png",
    alt: "ChatApp interface showing a conversation and the chat navigation panel",
    previewLabel: "ChatApp / conversations",
    visualWord: "hello.",
    theme: "project-lilac",
  },
  {
    title: "Book E-commerce",
    category: "Full-stack · E-commerce",
    description: "From finding the next good read to checkout, a complete online book-shopping experience.",
    details: "An online bookstore with authentication, searchable and filterable books, a shopping cart, checkout and order management. Built with React, Node.js and MongoDB.",
    focus: "Product discovery, shopping flows and order management.",
    stack: ["React", "Node.js", "MongoDB", "Ant Design"],
    live: null,
    github: "https://github.com/NKCuongz1901/bookEcom",
    image: "/assets/work/thumb3.png",
    alt: "Book e-commerce storefront with book categories and product listings",
    previewLabel: "Bookstore / discover your next read",
    visualWord: "one more page.",
    theme: "project-sand",
  },
];

export const expertise = [
  { title: "Frontend development", description: "Responsive interfaces with clear structure, reusable components and attention to the details people interact with.", tools: ["React", "Next.js", "TypeScript", "Tailwind CSS"] },
  { title: "Backend development", description: "The systems behind the interface: APIs, data, authentication and real-time connections.", tools: ["Node.js", "NestJS", "MongoDB", "Socket.IO"] },
  { title: "Interface & interaction", description: "Thoughtful layouts and purposeful motion that make digital experiences feel clear, approachable and a little more human.", tools: ["Responsive design", "GSAP", "Three.js", "Framer Motion"] },
];
