// src/data/dummy.js

export const posts = [
  {
    id: "p1",
    author: {
      id: "u1",
      name: "Riya Patel",
      headline: "Design Lead • UI/UX Club",
      avatar: "https://media.licdn.com/dms/image/v2/D4D22AQHp6mzvc_mk4A/feedshare-shrink_800/B4DZq1X55CGkAg-/0/1763979535068?e=1766016000&v=beta&t=jBk7R6GB8hrpAIvDf2q-sZ6BAEt-TFJSM0cd8VqpFg0",
    },
    isFollowing: false,
    caption:
      "Campus fest planning meeting tomorrow at 5 PM! Volunteers needed for stage, design, and logistics 🔥",
    tags: ["campusfest", "volunteer", "design"],
    mediaUrl:
      "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c",
    likes: 84,
    comments: 12,
    commentsList: [
      { name: "Aditi", text: "I'm joining 🔥" },
      { name: "Karan", text: "Sounds exciting!" },
    ],
    isLiked: false,
    isBookmarked: false,
    timeAgo: "3h",
  }
];

export const nestedComments = [
  { id: 1, parentId: null, author: "Aditi", text: "This is very helpful!" },
  { id: 2, parentId: 1, author: "Rohan", text: "Yes agreed!" },
  { id: 3, parentId: 2, author: "Nikhil", text: "Absolutely true" },
  { id: 4, parentId: 1, author: "Sia", text: "Thanks for sharing!" },
  { id: 5, parentId: null, author: "Manav", text: "Is there any deadline?" },
  { id: 6, parentId: 5, author: "Aditi", text: "Probably tomorrow." }
];

export const communities = [
  { id: "c1", name: "c/ComputerScience" },
  { id: "c2", name: "c/Design" },
  { id: "c3", name: "c/Events" },
  { id: "c4", name: "c/Placement" }
];

// src/data/dummy.js

export const dummyCommunities = [
  {
    id: "1",
    image: "https://picsum.photos/300/200?random=1",
    name: "Web Developers India",
    desc: "A community for frontend, backend and fullstack developers.",
    members: "12,230",
  },
  {
    id: "2",
    image: "https://picsum.photos/300/200?random=2",
    name: "AI & ML Research Club",
    desc: "A space for learners working on AI projects and ML models.",
    members: "8,551",
  },
  {
    id: "3",
    image: "https://picsum.photos/300/200?random=3",
    name: "Entrepreneurs Hub",
    desc: "Startup ideas, pitch reviews and business collaboration space.",
    members: "4,200",
  },
];

export const dummyCommunityDetails = {
  "1": {
    id: "1",
    image: "https://picsum.photos/400/300?random=11",
    name: "Web Developers India",
    desc: "A community for frontend, backend and fullstack developers.",
    fullDesc:
      "This is a vibrant community for developers across India to share knowledge, collaborate, and build together.",
    members: "12,230",
    rules: ["No spam", "Be respectful", "Only tech-related posts"],
    posts: [],
  },

  "2": {
    id: "2",
    image: "https://picsum.photos/400/300?random=12",
    name: "AI & ML Research Club",
    desc: "A space for learners working on AI projects and ML models.",
    fullDesc:
      "A research-focused community for ML engineers, students, and researchers.",
    members: "8,551",
    rules: ["No piracy", "Only AI/ML discussion", "Use code formatting"],
    posts: [],
  },

  "3": {
    id: "3",
    image: "https://picsum.photos/400/300?random=13",
    name: "Entrepreneurs Hub",
    desc: "Startup ideas, pitch reviews and business collaboration space.",
    fullDesc:
      "A place where founders, innovators, and hustlers share ideas and collaborate.",
    members: "4,200",
    rules: ["Be kind", "No unsolicited selling", "Startup topics only"],
    posts: [],
  },
};

export const dummyEvents = [
  {
    id: "e1",
    title: "Hackathon 2025 – Build Innovative Solutions",
    cover:
      "https://images.pexels.com/photos/1181354/pexels-photo-1181354.jpeg",
    date: "12 Dec 2025",
    time: "10:00 AM",
    location: "Auditorium Hall",
    club: "Tech Innovators Club",
    desc: "A 24-hour hackathon inviting developers, designers, and innovators to build creative solutions.",
  },

  {
    id: "e2",
    title: "Design Thinking Workshop",
    cover:
      "https://images.pexels.com/photos/3182773/pexels-photo-3182773.jpeg",
    date: "15 Dec 2025",
    time: "3:00 PM",
    location: "D-Block Lab 4",
    club: "UI/UX Design Club",
    desc: "Learn the fundamentals of design thinking and hands-on prototyping with experts.",
  },

  {
    id: "e3",
    title: "Entrepreneurship Meetup",
    cover:
      "https://images.pexels.com/photos/3184637/pexels-photo-3184637.jpeg",
    date: "20 Dec 2025",
    time: "5:00 PM",
    location: "Seminar Hall 2",
    club: "Entrepreneurs Hub",
    desc: "An open meetup for aspiring founders to pitch ideas, get feedback and network.",
  },
];


export const myCreatedEvents = [
  {
    id: "event_101",
    title: "Hackathon 2025 — Build for Future",
    club: "Tech Innovators Club",
    date: "2025-12-10",
    time: "10:00",
    location: "Main Auditorium",
    banner:
      "https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg",
    tags: ["hackathon", "coding", "innovation"],
  },
  {
    id: "event_102",
    title: "UI/UX Design Bootcamp",
    club: "UI/UX Design Club",
    date: "2025-12-12",
    time: "14:00",
    location: "Hall 3",
    banner:
      "https://images.pexels.com/photos/3182763/pexels-photo-3182763.jpeg",
    tags: ["design", "workshop"],
  },
  {
    id: "event_103",
    title: "Entrepreneurs Meetup 2025",
    club: "Entrepreneurs Hub",
    date: "2025-12-15",
    time: "16:00",
    location: "Conference Room 2",
    banner:
      "https://images.pexels.com/photos/3184603/pexels-photo-3184603.jpeg",
    tags: ["startup", "networking"],
  },
];


export const eventsData = [
  {
    id: 1,
    title: "Tech Innovators Summit 2025",
    club: "Computer Science Club",
    date: "12 Dec 2025",
    time: "10:00 AM",
    location: "Auditorium Hall",
    banner:
      "https://images.unsplash.com/photo-1522199710521-72d69614c702?w=1200",
    attendees: [
      { name: "Aarav Mehta", avatar: "https://i.pravatar.cc/50?img=1", department: "CSE" },
      { name: "Sana Khan", avatar: "https://i.pravatar.cc/50?img=2", department: "IT" },
      { name: "Rohit Sharma", avatar: "https://i.pravatar.cc/50?img=3", department: "ECE" },
      { name: "Yash Patil", avatar: "https://i.pravatar.cc/50?img=4", department: "MECH" },
      { name: "Nisha Das", avatar: "https://i.pravatar.cc/50?img=5", department: "CSE" },
      { name: "Ankit Verma", avatar: "https://i.pravatar.cc/50?img=6", department: "CIVIL" },
    ],
  },
];

export const notifications = [
  {
    id: 1,
    user: "Riya Patel",
    avatar: "https://i.pravatar.cc/150?img=32",
    message: "commented on your post",
    time: "2h ago",
    type: "comment",
    unread: true
  },
  {
    id: 2,
    user: "Arjun Mehra",
    avatar: "https://i.pravatar.cc/150?img=17",
    message: "started following you",
    time: "5h ago",
    type: "follow",
    unread: false
  },
  {
    id: 3,
    user: "Campus Bot",
    avatar: "https://cdn-icons-png.flaticon.com/512/4712/4712027.png",
    message: "Your post was approved by admin",
    time: "1d ago",
    type: "approval",
    unread: true
  },
  {
    id: 4,
    user: "System",
    avatar: "https://cdn-icons-png.flaticon.com/512/595/595067.png",
    message: "New event 'Hackathon 2024' released",
    time: "2d ago",
    type: "system",
    unread: false
  },
];

// src/data/dummySearch.js

export const dummySearch = {
  posts: [
    {
      id: "p1",
      author: {
        id: "u1",
        name: "Riya Patel",
        headline: "Design Lead • UI/UX Club",
        avatar: "https://i.pravatar.cc/150?img=32",
      },
      caption: "Campus fest planning meeting tomorrow at 5 PM! Volunteers needed for stage, design, and logistics 🔥",
      tags: ["campusfest", "volunteer", "design"],
      mediaUrl: "https://images.pexels.com/photos/3184637/pexels-photo-3184637.jpeg",
      likes: 84,
      comments: 12,
      commentsList: [{ name: "Aditi", text: "I'm joining 🔥" }, { name: "Karan", text: "Sounds exciting!" }],
      isFollowing: false,
      isLiked: false,
      isBookmarked: false,
      timeAgo: "3h"
    },
    {
      id: "p2",
      author: {
        id: "u2",
        name: "Arjun Mehra",
        headline: "CSE • 3rd Year",
        avatar: "https://i.pravatar.cc/150?img=17",
      },
      caption: "Anyone up for a quick DSA session this evening? Will cover graphs & trees.",
      tags: ["DSA", "graphs", "study"],
      mediaUrl: "",
      likes: 24,
      comments: 4,
      commentsList: [{ name: "Sneha", text: "Count me in!" }],
      isFollowing: true,
      isLiked: false,
      isBookmarked: false,
      timeAgo: "1d"
    }
  ],

  users: [
    {
      id: "u1",
      name: "Riya Patel",
      headline: "Design Lead • UI/UX Club",
      avatar: "https://i.pravatar.cc/150?img=32",
    },
    {
      id: "u2",
      name: "Arjun Mehra",
      headline: "Frontend Developer • React",
      avatar: "https://i.pravatar.cc/150?img=17",
    }
  ],

  communities: [
    {
      id: "c1",
      name: "Web Developers India",
      desc: "A community for frontend, backend and fullstack developers.",
      image: "https://picsum.photos/400/250?random=21",
      members: "12,230"
    },
    {
      id: "c2",
      name: "AI & ML Research Club",
      desc: "A space for learners working on AI projects and ML models.",
      image: "https://picsum.photos/400/250?random=22",
      members: "8,551"
    }
  ]
};


