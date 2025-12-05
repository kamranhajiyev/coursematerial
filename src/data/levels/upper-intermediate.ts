import { Level } from "../types";

export const upperIntermediateLevel: Level = {
    id: "upper-intermediate",
    name: "Upper-Intermediate",
    description: "Master the language",
    icon: "🎓",
    gradient: "primary",
    sections: [
        {
            id: "students-book",
            name: "Student's Book",
            type: "music",
            icon: "📖",
            lessons: [
                { id: 22, title: "Academic Discussions", audioSrc: "https://www2.cs.uic.edu/~i101/SoundFiles/StarWars60.wav", transcript: `According to recent research, the hypothesis suggests. The data indicates a correlation. We must analyze the methodology critically. The findings are statistically significant. Further investigation is warranted.` },
                { id: 23, title: "Formal Presentations", audioSrc: "https://www2.cs.uic.edu/~i101/SoundFiles/StarWars60.wav", transcript: `Good afternoon, ladies and gentlemen. Today I'll be presenting our quarterly results. As you can see from this chart. The implications are considerable. To summarize the key points. Thank you for your attention.` },
            ],
        },
        {
            id: "workbook",
            name: "Workbook",
            type: "music",
            icon: "📝",
            lessons: [
                { id: 24, title: "Critical Analysis", audioSrc: "https://www2.cs.uic.edu/~i101/SoundFiles/StarWars60.wav", transcript: `Upon closer examination, we discover. The author's argument lacks sufficient evidence. Nevertheless, certain aspects merit consideration. The underlying assumptions require scrutiny. We must evaluate objectively.` },
                { id: 25, title: "Nuanced Expressions", audioSrc: "https://www2.cs.uic.edu/~i101/SoundFiles/StarWars60.wav", transcript: `It could be argued that. To some extent, this appears valid. Conversely, one might contend. The situation is rather complex. There are subtle distinctions to consider. The matter remains somewhat ambiguous.` },
            ],
        },
        {
            id: "video",
            name: "Video",
            type: "video",
            icon: "🎬",
            videos: [
                { id: 12, title: "Academic Presentation Skills", downloadUrl: "#", size: "105 MB", transcript: `Master academic and professional presentations. Learn how to structure presentations effectively, use visual aids, engage your audience, handle questions, and deliver with confidence. We'll cover formal language, citation methods, and presentation techniques used in academic and professional settings.` },
                { id: 13, title: "Advanced Debate Techniques", downloadUrl: "#", size: "98 MB", transcript: `Develop advanced argumentation and debate skills. This lesson teaches logical reasoning, constructing persuasive arguments, countering opposing views, and using rhetorical devices effectively. Perfect for academic debates, business negotiations, and articulating complex viewpoints.` },
            ],
        },
        {
            id: "books",
            name: "Books",
            type: "books",
            icon: "📚",
            books: [
                { id: 12, title: "Mastery Grammar Guide", downloadUrl: "#", format: "PDF" },
                { id: 13, title: "Academic Writing Excellence", downloadUrl: "#", format: "PDF" },
            ],
        },
    ],
};
