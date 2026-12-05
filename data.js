const SITE = {
  name: "Muhammad Umer",
  role: "3D artist, Programmer, and Game Developer",
  tagline: "Blender renders, C++ and Godot projects, and open source work.",

  // Email split into two strings to hide from basic web scrapers
  email: "Umerharoon4590" + "@" + "gmail.com",

  // Your usernames. While github is "yourname" the site shows placeholder
  // contribution data; set your real username to load live data
  github: "BlazerUmer",

  // Update this below if you change your custom URL on LinkedIn!
  linkedin: "muhammad-umer-fast",
  instagram: "kms_umer",

  // Add a render: put the image in /images and add a line here.
  // Optional: add `video: "images/your-video.mp4"` to make it playable in the lightbox.
  renders: [
    { src: "images/render-1.png", title: "The Donut. My Very First Render.", tools: "Blender" },
    { src: "images/render-2.png", title: "A low Poly Sword in the Stone", tools: "Blender" },
    { src: "images/render-3.png", title: "Cup and Vase Practise Model", tools: "Blender" },
    { src: "images/render-4.png", title: "A Brain", tools: "Blender" },
    { src: "images/video-1.mp4", title: "My first 3D Animation!", tools: "Blender" }
  ],

  // icon: godot | github | code | cpp | blender | git
  projects: [
    {
      title: "Astral Express",
      desc: "A 2d platformer/Shooter that won Haven lahore, an event by Hackclub.",
      tags: ["Godot", "GDScript"],
      url: "https://github.com/ahmad-codes-ai/Haven-Game-Jam",
      icon: "godot"
    },
    {
      title: "PF Project Rickshaw Rush",
      desc: "A 3D game made using raylib c++ and custom 3D models made in blender.",
      tags: ["C++", "GitHub", "Opensource"],
      url: "https://github.com/BlazerUmer/Ricksaw-Rush-.PF-Project",
      icon: "github"
    },
    {
      title: "PikoBox",
      desc: "A small 2D platforming game made in godot for Jam Game by Hacklub.",
      tags: ["Godot", "GDScript", "Opensource"],
      url: "https://mrblxze.itch.io/piko-box",
      icon: "godot"
    },
     {
      title: "Slime Fighter",
      desc: "My first game in godot made using brackeys tutorial video.",
      tags: ["Godot", "GDScript"],
      url: "https://github.com/BlazerUmer/My-First-game-in-godot.-Slime-Fighter",
      icon: "godot"
    },
    {
      title: "Programming Fundamental Assignments",
      desc: "My first semester assignments of programming fundamentals.",
      tags: ["Godot", "GDScript"],
      url: "https://github.com/BlazerUmer/Programming-Fundamentals-Assignments",
      icon: "github"
    },
  ],

  events: [
    {
      title: "ACM Game Development Seminar",
      date: "September 2026",
      place: "FAST NUCES Lahore",
      text: "Game Developers from Game District were invited and our team got the opportunity to present a game idea. We went with a story game called Ethan's Memoir which sadly did not win but we got an opportunity to learn and grow.",
      photos: [
        { src: "images/events/acm game dev.jpg", title: "Taken from FAST-NUCES Lahore Facebook" }
      ]
    },
    {
      title: "Haven Lahore",
      date: "November 2026",
      place: "NASTP,Cantt",
      text: "Competing at Haven Lahore, an exciting hackathon hosted by Hack Club, our team pushed our creativity and coding skills to the limit, built something truly memorable, and won first place.",
      photos: [
        { src: "images/events/Haven Lahore.JPG", title: "Our winning picture" }
      ]
    }
  ]
};