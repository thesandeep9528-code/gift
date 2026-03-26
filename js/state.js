// Central State Manager
export const state = {
    heartsCollected: 0,
    unlockedPhotos: [],
    currentLevel: 1,
    isSongPlaying: false,
    isGameSlowed: false,
    uploadedPhotos: [],
    
    // The secret date password for Feature 13
    secretPassword: "143",   // ← CHANGE THIS to your special date! e.g. "14feb"
    
    // Pre-loaded gallery photos from /images folder
    staticPhotos: [
        { src: "images/photo1.jpg", caption: "Holding your hand is my favorite place to be ❤️" },
        { src: "images/photo2.jpg", caption: "That beautiful smile with those glasses... 🥺💖" },
        { src: "images/photo3.jpg", caption: "Just lost in your eyes... you are so cute ❤️" }
    ],
    
    // Story memory options
    memories: [
        {
            label: "First Date ❤️",
            image: "images/photo1.jpg",
            message: "That day… I knew you were something special 💖"
        },
        {
            label: "Long Drive 🚗",
            image: "images/photo2.jpg",
            message: "Singing together on an empty road — pure magic 🎶"
        },
        {
            label: "Movie Night 🎬",
            image: "images/photo3.jpg",
            message: "We talked more than we watched the movie 😊❤️"
        }
    ],
    
    // Random secret messages for Feature 2
    secretMessages: [
        "You are my peace ❤️",
        "I'm lucky to have you 🥺",
        "Stay with me forever 💖",
        "Every moment with you is a blessing 🌸",
        "You are my home ❤️",
        "My heart chose you, every single time 💕"
    ],
    
    // Quiz questions & answers for Feature 7
    quizQuestions: [
        {
            q: "Who loves you more? 😏",
            options: ["Me 😎", "Obviously you 😍"],
            replies: [
                "Exactly!! I love you to infinity 💖",
                "Aww, you just made my heart melt 🥺❤️"
            ]
        },
        {
            q: "What do I think about every day?",
            options: ["You 💕", "Just you 🥹"],
            replies: [
                "Correct! You are always on my mind 🌹",
                "Double correct! You are my everything 💖"
            ]
        },
        {
            q: "Best part of my day is?",
            options: ["Talking to you 💬", "Seeing your smile 😊"],
            replies: [
                "Yes! Your voice makes everything better 🎶❤️",
                "That smile… it fixes everything 🥺💖"
            ]
        }
    ],
    
    // AI-like responses for Feature 10
    sayResponses: [
        "I wish I could hear you right now ❤️",
        "That's exactly how I feel about you too 🥺",
        "You always know the right things to say 💖",
        "Keep talking… I'll never get tired of you ❤️",
        "Every word from you makes my day better 🌸",
        "I love you more with every word 💕"
    ]
};
