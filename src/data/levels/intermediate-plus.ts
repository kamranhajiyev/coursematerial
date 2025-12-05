import { Level } from "../types";

export const intermediatePlusLevel: Level = {
    id: "intermediate-plus",
    name: "Intermediate Plus",
    description: "Advance your fluency",
    icon: "⭐",
    gradient: "primary",
    sections: [
        {
            id: "students-book",
            name: "Student's Book",
            type: "music",
            icon: "📖",
            lessons: [
                { id: 18, title: "Negotiations & Discussions", audioSrc: "https://www2.cs.uic.edu/~i101/SoundFiles/StarWars60.wav", transcript: `Let's negotiate the terms. What are your requirements? We need better conditions. I understand your position. Perhaps we can compromise. What do you propose? Let me make a counteroffer.` },
                { id: 19, title: "Cultural Topics", audioSrc: "https://www2.cs.uic.edu/~i101/SoundFiles/StarWars60.wav", transcript: `Different cultures have unique traditions. In my country, we celebrate many festivals. Tell me about your customs. That's fascinating. Cultural exchange enriches our understanding. I completely agree.` },
            ],
        },
        {
            id: "workbook",
            name: "Workbook",
            type: "music",
            icon: "📝",
            lessons: [
                { id: 20, title: "Complex Descriptions", audioSrc: "https://www2.cs.uic.edu/~i101/SoundFiles/StarWars60.wav", transcript: `The building is remarkably modern. Its architecture is stunning. The interior design is sophisticated. Every detail has been carefully considered. The atmosphere is both elegant and welcoming.` },
                { id: 21, title: "Arguments & Debates", audioSrc: "https://www2.cs.uic.edu/~i101/SoundFiles/StarWars60.wav", transcript: `I'd like to argue that technology benefits society. On the contrary, it has some drawbacks. Let me present evidence. Your points are valid, but consider this. We must weigh the pros and cons carefully.` },
            ],
        },
        {
            id: "video",
            name: "Video",
            type: "video",
            icon: "🎬",
            videos: [
                { id: 10, title: "Advanced Conversations", downloadUrl: "#", size: "89 MB", transcript: `Take your conversation skills to the next level. This video focuses on nuanced discussions, expressing complex ideas, using advanced vocabulary naturally, and understanding subtle meanings. We'll practice debates, negotiations, and sophisticated dialogue techniques.` },
                { id: 11, title: "Cultural Communication", downloadUrl: "#", size: "94 MB", transcript: `Understanding cultural differences is key to effective communication. Learn about communication styles, body language, cultural sensitivities, and how to adapt your language for different cultural contexts. We'll explore idioms, customs, and cross-cultural communication strategies.` },
            ],
        },
        {
            id: "books",
            name: "Books",
            type: "books",
            icon: "📚",
            books: [
                { id: 10, title: "Advanced Grammar Structures", downloadUrl: "#", format: "PDF" },
                { id: 11, title: "Professional Communication", downloadUrl: "#", format: "PDF" },
            ],
        },
    ],
};
