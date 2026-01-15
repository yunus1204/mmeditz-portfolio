// Content configuration file - edit all brand details, portfolio items, testimonials here

export const brandConfig = {
  name: "MMeditz",
  tagline: "Turn raw clips into scroll-stopping stories.",
  description: "Professional video editing for reels, shorts, events, and businesses.",
  location: "Worldwide (Remote Service)",

  contact: {
    whatsapp: ["+91 7695822300", "+91 7540066492"],
    email: ["yunusmohammedyunusm@gmail.com", "mahaprabusivasamy@gmail.com"],
    instagram: "Link coming soon",
    youtube: "Link coming soon",
  },

  languages: ["English"],
  paymentMethods: ["UPI", "Bank Transfer"],
  currency: "₹",

  delivery: {
    standard: "2 to 3 days",
    urgent: "Available based on discussion",
    revisions: 3,
  },

  pricing: {
    firstTime: 150,
    repeat: 300,
    duration: "30 seconds",
    note: "Longer than 30 seconds: Custom quote",
  },

  services: [
    {
      id: 1,
      title: "Reels & Shorts Editing",
      description: "Scroll-stopping short-form videos optimized for Instagram and TikTok.",
      icon: "Play",
    },
    {
      id: 2,
      title: "Celebration Highlights",
      description: "Weddings, birthdays, anniversaries—beautifully packaged memories.",
      icon: "Sparkles",
    },
    {
      id: 3,
      title: "Travel & Wrap Videos",
      description: "Month wraps and year-end compilations with cinematic flair.",
      icon: "MapPin",
    },
    {
      id: 4,
      title: "Business Showcase",
      description: "Customer testimonials, product highlights, and brand stories.",
      icon: "Briefcase",
    },
  ],

  categories: [
    { id: "all", label: "All" },
    { id: "personal", label: "Personal Story Edit" },
    { id: "testimonials", label: "Client Testimonials" },
    { id: "product", label: "Product Showcase" },
    { id: "wrap", label: "Monthly / Yearly Wrap" },
    { id: "celebration", label: "Celebration Highlights" },
    { id: "friends", label: "Friends & Fun Moments" },
  ],
}

export const portfolioItems = [
  {
    id: 1,
    title: "Summer Travel Montage",
    category: "friends",
    duration: "30s",
    description: "A vibrant travel reel capturing wanderlust moments.",
    thumbnail: "/1.jpeg",
    videoUrl: "https://drive.google.com/file/d/1NK0eYp6p5UGunaNfmeEnIdc62bgur-Gk/view?usp=sharing",
    platform: "Drive",
  },
  {
    id: 2,
    title: "Customer Golden Review",
    category: "testimonials",
    duration: "32s",
    description: "An emotional journey through the most special day.",
    // thumbnail: "/wedding-video-thumbnail.jpg",
    thumbnail: "/2.png",
    videoUrl: "https://drive.google.com/file/d/15fFPAyaObgiMKhfsyh4xONs8VQv-gMD3/view?usp=sharing",
    platform: "Drive",
  },
  {
    id: 3,
    title: "Client Success Story",
    category: "testimonials",
    duration: "34s",
    description: "Authentic customer testimonial beautifully edited.",
    thumbnail: "/6.jpg",
    videoUrl: "https://drive.google.com/file/d/1dSHlgZBTx8IXlqjcNevNu6tP0LAmqWd7/view?usp=sharing",
    platform: "Drive",
  },
  {
    id: 4,
    title: "Product Showcase Reel",
    category: "product",
    duration: "19s",
    description: "E-commerce product highlight with smooth transitions.",
    // thumbnail: "/product-video-thumbnail.jpg",
    thumbnail: "/4.jpeg",
    videoUrl: "https://drive.google.com/file/d/1F4nnAdrfYrnq_2ml1JXN7ptz-kbZe51p/view?usp=sharing",
    platform: "Drive",
  },
  {
    id: 5,
    title: "Year in Review 2025",
    category: "wrap",
    duration: "24s",
    description: "A cinematic compilation of the year's best moments.",
    thumbnail: "/3.png",
    videoUrl: "https://drive.google.com/file/d/1imqvsfVRj4dxpUCtrXuTcrxJEQWzDAGj/view?usp=sharing",
    platform: "Drive",
  },
  {
    id: 6,
    title: "Personal Vlog Intro",
    category: "personal",
    duration: "12s",
    description: "A punchy intro with dynamic editing and effects.",
    thumbnail: "/5.jpeg",
    // videoUrl: "https://drive.google.com/file/d/6_example/preview",
    videoUrl: "https://drive.google.com/file/d/144xaJ1EE4ri4KqGAO5uTShufMPjIfSQ2/view?usp=sharing",
    
    platform: "Drive",
  },
  {
    id: 7,
    title: "Friends Briyani Reunion",
    category: "celebration",
    duration: "27s",
    description: "Cherished moments from a special gathering.",
    thumbnail: "/7.jpeg",
    videoUrl: "https://drive.google.com/file/d/1ck9znT_d4k_6o1h9XGxvHROQjPttujdY/view?usp=sharing",
    platform: "Drive",
  },
  {
    id: 8,
    title: "Onam Corporate Event Coverage",
    category: "testimonials",
    duration: "32s",
    description: "Professional event highlights with testimonials.",
    thumbnail: "/8.jpeg",
    videoUrl: "https://drive.google.com/file/d/16tABVJ4eSNORlr9oiPhDXcm6bWhAz305/view?usp=sharing",
    platform: "Drive",
  },
  {
    id: 9,
    title: "Friends Adventure Vlog",
    category: "friends",
    duration: "38s",
    description: "A fun-filled adventure edited for maximum entertainment.",
    thumbnail: "/9.png",
    videoUrl: "https://drive.google.com/file/d/1PDz8tcr8OQz2u_aCagPokh8vtyEBkGrX/view?usp=sharing",
    platform: "Drive",
  },
]

export const testimonials = [
  {
    id: 1,
    name: "Sarah Johnson",
    role: "Content Creator",
    message:
      "MMeditz transformed my raw footage into something I never imagined possible. The attention to detail and turnaround time is unmatched!",
    rating: 5,
  },
  {
    id: 2,
    name: "Raj Patel",
    role: "Small Business Owner",
    message: "Professional, responsive, and delivered exactly what I needed for my product launch. Highly recommended!",
    rating: 5,
  },
  {
    id: 3,
    name: "Emma Wilson",
    role: "Wedding Planner",
    message:
      "My couples absolutely loved the wedding edit. It captured the emotion perfectly. Will definitely work together again!",
    rating: 5,
  },
  {
    id: 4,
    name: "Marcus Chen",
    role: "Brand Manager",
    message:
      "The testimonial videos boosted our credibility instantly. Great work and fantastic communication throughout.",
    rating: 5,
  },
  {
    id: 5,
    name: "Priya Sharma",
    role: "Travel Influencer",
    message: "My followers were blown away by the travel reel quality. Booking another edit ASAP. Thank you!",
    rating: 5,
  },
  {
    id: 6,
    name: "David Kim",
    role: "Event Organizer",
    message: "Turned our corporate event into a compelling highlight reel. Professionalism at its finest.",
    rating: 5,
  },
]

export const faqData = [
  {
    question: "What footage should I send?",
    answer:
      "Send your raw clips as high-quality video files via Google Drive, WeTransfer, or WhatsApp. File format: MP4, MOV, or AVI. Include any reference videos, music preferences, and specific instructions.",
  },
  {
    question: "What's your turnaround time?",
    answer:
      "Standard turnaround is 2–3 days. Urgent delivery is available based on discussion. Submit your footage and we'll confirm the exact timeline.",
  },
  {
    question: "How many revisions are included?",
    answer:
      "3 revisions are included in every package. Each revision covers color adjustments, timing changes, text/caption modifications, or style tweaks.",
  },
  {
    question: "What payment methods do you accept?",
    answer: "We accept UPI and Bank Transfer. Payments must be made before final export.",
  },
  {
    question: "Can you edit longer videos?",
    answer:
      "Yes! Videos longer than 30 seconds require a custom quote. Message on WhatsApp with your requirements and we'll send pricing.",
  },
  {
    question: "What's included in the edit?",
    answer:
      "Clean cuts & pacing, beat sync (if music provided), basic color correction, export ready for Reels/Shorts, and captions/subtitles (on request).",
  },
]
