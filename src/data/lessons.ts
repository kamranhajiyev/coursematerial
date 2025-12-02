export interface Lesson {
  id: number;
  title: string;
  audioSrc: string;
  transcript?: string;
}

export interface VideoItem {
  id: number;
  title: string;
  downloadUrl: string;
  size: string;
  videoUrl?: string;
  transcript?: string;
}

export interface BookItem {
  id: number;
  title: string;
  downloadUrl: string;
  format: string;
}

export interface Unit {
  id: number;
  title: string;
  recordings: Lesson[];
}

export interface Section {
  id: string;
  name: string;
  type: "music" | "video" | "books" | "recordings";
  icon: string;
  lessons?: Lesson[];
  units?: Unit[];
  videos?: VideoItem[];
  books?: BookItem[];
}

export interface Level {
  id: string;
  name: string;
  description: string;
  icon: string;
  gradient: "primary" | "accent";
  sections: Section[];
}

// Demo sources - in production, these would be real files
export const levels: Level[] = [
  {
    id: "beginner",
    name: "Beginner",
    description: "Start your English journey",
    icon: "🌱",
    gradient: "primary",
    sections: [
      {
        id: "students-book",
        name: "Student's Book",
        type: "music",
        icon: "📖",
        lessons: [
          { id: 1, title: "Greetings & Introductions", audioSrc: "https://www2.cs.uic.edu/~i101/SoundFiles/StarWars60.wav", transcript: "Hello! Good morning. How are you today? I'm fine, thank you. Nice to meet you. My name is Sarah. What's your name? Pleased to meet you." },
          { id: 2, title: "Basic Vocabulary", audioSrc: "https://www2.cs.uic.edu/~i101/SoundFiles/StarWars60.wav", transcript: "This is a book. That is a pen. These are apples. Those are oranges. I have a cat. She has a dog. We are students. They are teachers." },
          { id: 3, title: "Numbers & Counting", audioSrc: "https://www2.cs.uic.edu/~i101/SoundFiles/StarWars60.wav", transcript: "One, two, three, four, five. Six, seven, eight, nine, ten. There are five books on the table. I have three brothers and two sisters. She is twenty years old." },
        ],
      },
      {
        id: "workbook",
        name: "Workbook",
        type: "music",
        icon: "📝",
        lessons: [
          { id: 4, title: "Colors & Shapes", audioSrc: "https://www2.cs.uic.edu/~i101/SoundFiles/StarWars60.wav", transcript: "This is red. That is blue. The sky is blue. The sun is yellow. The grass is green. This is a circle. That is a square. Here is a triangle." },
          { id: 5, title: "Daily Routines", audioSrc: "https://www2.cs.uic.edu/~i101/SoundFiles/StarWars60.wav", transcript: "I wake up at seven o'clock. I brush my teeth. I eat breakfast. I go to school. I study English. I come home. I do my homework. I go to bed at ten o'clock." },
        ],
      },
      {
        id: "video",
        name: "Video",
        type: "video",
        icon: "🎬",
        videos: [
          { id: 1, title: "Introduction to Greetings", downloadUrl: "#", size: "45 MB", transcript: "Welcome to this lesson on greetings and introductions. In this video, we'll learn the most common ways to greet people in English. Let's start with basic greetings like Hello, Hi, Good morning, Good afternoon, and Good evening. We'll also practice introducing yourself and asking someone's name." },
          { id: 2, title: "Basic Vocabulary Visual Guide", downloadUrl: "#", size: "67 MB", transcript: "This visual guide will help you learn essential everyday vocabulary. We'll explore common objects, places, and actions through images and clear pronunciation. By the end of this video, you'll be able to identify and name everyday items in English." },
          { id: 3, title: "Numbers Pronunciation", downloadUrl: "#", size: "38 MB", transcript: "Learning to count and pronounce numbers correctly is essential. In this lesson, we'll practice numbers from 1 to 100, learn how to say phone numbers, addresses, and prices. We'll also cover ordinal numbers like first, second, third." },
        ],
      },
      {
        id: "books",
        name: "Books",
        type: "books",
        icon: "📚",
        books: [
          { id: 1, title: "Beginner English Grammar", downloadUrl: "#", format: "PDF" },
          { id: 2, title: "Essential Vocabulary Guide", downloadUrl: "#", format: "PDF" },
          { id: 3, title: "Practice Workbook", downloadUrl: "#", format: "PDF" },
        ],
      },
    ],
  },
  {
    id: "elementary",
    name: "Elementary",
    description: "Build your foundation",
    icon: "🌿",
    gradient: "accent",
    sections: [
      {
        id: "students-book",
        name: "Student's Book",
        type: "music",
        icon: "📖",
        lessons: [
          { id: 6, title: "Family & Relationships", audioSrc: "https://www2.cs.uic.edu/~i101/SoundFiles/StarWars60.wav", transcript: "This is my family. My father works in an office. My mother is a teacher. I have two siblings. My brother is older than me. My sister is younger." },
          { id: 7, title: "Food & Drinks", audioSrc: "https://www2.cs.uic.edu/~i101/SoundFiles/StarWars60.wav", transcript: "I like pizza. Do you like coffee? I prefer tea. What's your favorite food? I love chocolate. We eat breakfast together. She drinks water every day." },
        ],
      },
      {
        id: "workbook",
        name: "Workbook",
        type: "music",
        icon: "📝",
        lessons: [
          { id: 8, title: "Shopping & Money", audioSrc: "https://www2.cs.uic.edu/~i101/SoundFiles/StarWars60.wav", transcript: "How much is this? It costs ten dollars. That's too expensive. Can I have a discount? I'll buy two, please. Do you accept credit cards?" },
          { id: 9, title: "Weather & Seasons", audioSrc: "https://www2.cs.uic.edu/~i101/SoundFiles/StarWars60.wav", transcript: "It's sunny today. It was rainy yesterday. Winter is cold. Summer is hot. Spring is beautiful. I like autumn. What's the weather like?" },
        ],
      },
      {
        id: "video",
        name: "Video",
        type: "video",
        icon: "🎬",
        videos: [
          { id: 4, title: "Family Vocabulary", downloadUrl: "#", size: "52 MB", transcript: "Family is important in every culture. In this video, we'll learn vocabulary for family members: mother, father, sister, brother, grandmother, grandfather, aunt, uncle, cousin, and more. We'll also practice talking about your family and describing family relationships." },
          { id: 5, title: "Food & Restaurant Conversations", downloadUrl: "#", size: "61 MB", transcript: "Let's explore food vocabulary and common restaurant situations. You'll learn how to order food, ask about menu items, make requests, and handle the bill. We'll practice dialogues for different dining scenarios from fast food to formal restaurants." },
        ],
      },
      {
        id: "books",
        name: "Books",
        type: "books",
        icon: "📚",
        books: [
          { id: 4, title: "Elementary Grammar Essentials", downloadUrl: "#", format: "PDF" },
          { id: 5, title: "Everyday Vocabulary", downloadUrl: "#", format: "PDF" },
        ],
      },
    ],
  },
  {
    id: "pre-intermediate",
    name: "Pre-Intermediate",
    description: "Expand your skills",
    icon: "🌳",
    gradient: "primary",
    sections: [
      {
        id: "students-book",
        name: "Student's Book",
        type: "music",
        icon: "📖",
        lessons: [
          { id: 10, title: "Travel & Transportation", audioSrc: "https://www2.cs.uic.edu/~i101/SoundFiles/StarWars60.wav", transcript: "Where are you going? I'm traveling to London. How will you get there? I'll take a plane. The train is cheaper. The bus takes longer. Have a safe journey!" },
          { id: 11, title: "Health & Body", audioSrc: "https://www2.cs.uic.edu/~i101/SoundFiles/StarWars60.wav", transcript: "I have a headache. She feels sick. You should see a doctor. Take this medicine twice a day. Get some rest. Drink plenty of water. I hope you feel better soon." },
        ],
      },
      {
        id: "workbook",
        name: "Workbook",
        type: "music",
        icon: "📝",
        lessons: [
          { id: 12, title: "Hobbies & Interests", audioSrc: "https://www2.cs.uic.edu/~i101/SoundFiles/StarWars60.wav", transcript: "What do you do in your free time? I enjoy reading books. She loves playing tennis. He's interested in photography. We often go hiking on weekends." },
          { id: 13, title: "Making Plans", audioSrc: "https://www2.cs.uic.edu/~i101/SoundFiles/StarWars60.wav", transcript: "Are you free tomorrow? Let's meet at six. I'll pick you up. We could go to the cinema. That sounds great. See you then!" },
        ],
      },
      {
        id: "video",
        name: "Video",
        type: "video",
        icon: "🎬",
        videos: [
          { id: 6, title: "Unit 1", downloadUrl: "#", size: "73 MB", videoUrl: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/dvd/pre/Pre_Int_01.mp4", transcript: "Transcript for Pre-Intermediate Unit 1 will be added." },
          { id: 7, title: "Unit 2", downloadUrl: "#", size: "58 MB", videoUrl: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/dvd/pre/Pre_Int_02.mp4", transcript: "Transcript for Pre-Intermediate Unit 2 will be added." },
          { id: 8, title: "Unit 3", downloadUrl: "#", size: "65 MB", videoUrl: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/dvd/pre/Pre_Int_03.mp4", transcript: "Transcript for Pre-Intermediate Unit 3 will be added." },
          { id: 9, title: "Unit 4", downloadUrl: "#", size: "62 MB", videoUrl: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/dvd/pre/Pre_Int_04.mp4", transcript: "Transcript for Pre-Intermediate Unit 4 will be added." },
          { id: 10, title: "Unit 5", downloadUrl: "#", size: "70 MB", videoUrl: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/dvd/pre/Pre_Int_05.mp4", transcript: "Transcript for Pre-Intermediate Unit 5 will be added." },
          { id: 11, title: "Unit 6", downloadUrl: "#", size: "68 MB", videoUrl: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/dvd/pre/Pre_Int_06.mp4", transcript: "Transcript for Pre-Intermediate Unit 6 will be added." },
          { id: 12, title: "Unit 7", downloadUrl: "#", size: "71 MB", videoUrl: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/dvd/pre/Pre_Int_07.mp4", transcript: "Transcript for Pre-Intermediate Unit 7 will be added." },
          { id: 13, title: "Unit 8", downloadUrl: "#", size: "69 MB", videoUrl: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/dvd/pre/Pre_Int_08.mp4", transcript: "Transcript for Pre-Intermediate Unit 8 will be added." },
          { id: 14, title: "Unit 9", downloadUrl: "#", size: "66 MB", videoUrl: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/dvd/pre/Pre_Int_09.mp4", transcript: "Transcript for Pre-Intermediate Unit 9 will be added." },
          { id: 15, title: "Unit 10", downloadUrl: "#", size: "72 MB", videoUrl: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/dvd/pre/Pre_Int_10.mp4", transcript: "Transcript for Pre-Intermediate Unit 10 will be added." },
          { id: 16, title: "Unit 11", downloadUrl: "#", size: "67 MB", videoUrl: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/dvd/pre/Pre_Int_11.mp4", transcript: "Transcript for Pre-Intermediate Unit 11 will be added." },
          { id: 17, title: "Unit 12", downloadUrl: "#", size: "74 MB", videoUrl: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/dvd/pre/Pre_Int_12.mp4", transcript: "Transcript for Pre-Intermediate Unit 12 will be added." },
        ],
      },
      {
        id: "books",
        name: "Books",
        type: "books",
        icon: "📚",
        books: [
          { id: 6, title: "Pre-Intermediate Grammar Guide", downloadUrl: "#", format: "PDF" },
          { id: 7, title: "Phrasal Verbs Handbook", downloadUrl: "#", format: "PDF" },
        ],
      },
    ],
  },
  {
    id: "intermediate",
    name: "Intermediate",
    description: "Build your confidence",
    icon: "🚀",
    gradient: "accent",
    sections: [
      {
        id: "students-book",
        name: "Student's Book",
        type: "recordings",
        icon: "📖",
        units: [
          {
            id: 1,
            title: "Unit 1",
            recordings: [
              { id: 101, title: "Recording 1", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/int/st/Unit01Recording01.mp3", transcript: "AudioScript for Recording 1 will be available soon." },
              { id: 102, title: "Recording 2", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/int/st/Unit01Recording02.mp3", transcript: "AudioScript for Recording 2 will be available soon." },
              { id: 103, title: "Recording 3", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/int/st/Unit01Recording03.mp3", transcript: "AudioScript for Recording 3 will be available soon." },
              { id: 104, title: "Recording 4", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/int/st/Unit01Recording04.mp3", transcript: "AudioScript for Recording 4 will be available soon." },
              { id: 105, title: "Recording 5", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/int/st/Unit01Recording05.mp3", transcript: "AudioScript for Recording 5 will be available soon." },
              { id: 106, title: "Recording 6", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/int/st/Unit01Recording06.mp3", transcript: "AudioScript for Recording 6 will be available soon." },
              { id: 107, title: "Recording 7", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/int/st/Unit01Recording07.mp3", transcript: "AudioScript for Recording 7 will be available soon." },
            ],
          },
          {
            id: 2,
            title: "Unit 2",
            recordings: [
              { id: 201, title: "Recording 1", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/int/st/Unit02Recording01.mp3", transcript: "AudioScript for Recording 1 will be available soon." },
              { id: 202, title: "Recording 2", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/int/st/Unit02Recording02.mp3", transcript: "AudioScript for Recording 2 will be available soon." },
              { id: 203, title: "Recording 3", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/int/st/Unit02Recording03.mp3", transcript: "AudioScript for Recording 3 will be available soon." },
              { id: 204, title: "Recording 4", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/int/st/Unit02Recording04.mp3", transcript: "AudioScript for Recording 4 will be available soon." },
              { id: 205, title: "Recording 5", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/int/st/Unit02Recording05.mp3", transcript: "AudioScript for Recording 5 will be available soon." },
              { id: 206, title: "Recording 6", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/int/st/Unit02Recording06.mp3", transcript: "AudioScript for Recording 6 will be available soon." },
              { id: 207, title: "Recording 7", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/int/st/Unit02Recording07.mp3", transcript: "AudioScript for Recording 7 will be available soon." },
              { id: 208, title: "Recording 8", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/int/st/Unit02Recording08.mp3", transcript: "AudioScript for Recording 8 will be available soon." },
              { id: 209, title: "Recording 9", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/int/st/Unit02Recording09.mp3", transcript: "AudioScript for Recording 9 will be available soon." },
              { id: 210, title: "Recording 10", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/int/st/Unit02Recording10.mp3", transcript: "AudioScript for Recording 10 will be available soon." },
              { id: 211, title: "Recording 11", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/int/st/Unit02Recording11.mp3", transcript: "AudioScript for Recording 11 will be available soon." },
            ],
          },
          {
            id: 3,
            title: "Unit 3",
            recordings: [
              { id: 301, title: "Recording 1", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/int/st/Unit03Recording01.mp3", transcript: "AudioScript for Recording 1 will be available soon." },
              { id: 302, title: "Recording 2", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/int/st/Unit03Recording02.mp3", transcript: "AudioScript for Recording 2 will be available soon." },
              { id: 303, title: "Recording 3", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/int/st/Unit03Recording03.mp3", transcript: "AudioScript for Recording 3 will be available soon." },
              { id: 304, title: "Recording 4", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/int/st/Unit03Recording04.mp3", transcript: "AudioScript for Recording 4 will be available soon." },
              { id: 305, title: "Recording 5", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/int/st/Unit03Recording05.mp3", transcript: "AudioScript for Recording 5 will be available soon." },
              { id: 306, title: "Recording 6", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/int/st/Unit03Recording06.mp3", transcript: "AudioScript for Recording 6 will be available soon." },
              { id: 307, title: "Recording 7", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/int/st/Unit03Recording07.mp3", transcript: "AudioScript for Recording 7 will be available soon." },
            ],
          },
          {
            id: 4,
            title: "Unit 4",
            recordings: [
              { id: 401, title: "Recording 1", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/int/st/Unit04Recording01.mp3", transcript: "AudioScript for Recording 1 will be available soon." },
              { id: 402, title: "Recording 2", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/int/st/Unit04Recording02.mp3", transcript: "AudioScript for Recording 2 will be available soon." },
              { id: 403, title: "Recording 3", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/int/st/Unit04Recording03.mp3", transcript: "AudioScript for Recording 3 will be available soon." },
              { id: 404, title: "Recording 4", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/int/st/Unit04Recording04.mp3", transcript: "AudioScript for Recording 4 will be available soon." },
              { id: 405, title: "Recording 5", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/int/st/Unit04Recording05.mp3", transcript: "AudioScript for Recording 5 will be available soon." },
              { id: 406, title: "Recording 6", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/int/st/Unit04Recording06.mp3", transcript: "AudioScript for Recording 6 will be available soon." },
              { id: 407, title: "Recording 7", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/int/st/Unit04Recording07.mp3", transcript: "AudioScript for Recording 7 will be available soon." },
              { id: 408, title: "Recording 8", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/int/st/Unit04Recording08.mp3", transcript: "AudioScript for Recording 8 will be available soon." },
            ],
          },
          {
            id: 5,
            title: "Unit 5",
            recordings: [
              { id: 501, title: "Recording 1", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/int/st/Unit05Recording01.mp3", transcript: "AudioScript for Recording 1 will be available soon." },
              { id: 502, title: "Recording 2", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/int/st/Unit05Recording02.mp3", transcript: "AudioScript for Recording 2 will be available soon." },
              { id: 503, title: "Recording 3", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/int/st/Unit05Recording03.mp3", transcript: "AudioScript for Recording 3 will be available soon." },
              { id: 504, title: "Recording 4", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/int/st/Unit05Recording04.mp3", transcript: "AudioScript for Recording 4 will be available soon." },
              { id: 505, title: "Recording 5", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/int/st/Unit05Recording05.mp3", transcript: "AudioScript for Recording 5 will be available soon." },
              { id: 506, title: "Recording 6", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/int/st/Unit05Recording06.mp3", transcript: "AudioScript for Recording 6 will be available soon." },
              { id: 507, title: "Recording 7", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/int/st/Unit05Recording07.mp3", transcript: "AudioScript for Recording 7 will be available soon." },
              { id: 508, title: "Recording 8", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/int/st/Unit05Recording08.mp3", transcript: "AudioScript for Recording 8 will be available soon." },
            ],
          },
          {
            id: 6,
            title: "Unit 6",
            recordings: [
              { id: 601, title: "Recording 1", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/int/st/Unit06Recording01.mp3", transcript: "AudioScript for Recording 1 will be available soon." },
              { id: 602, title: "Recording 2", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/int/st/Unit06Recording02.mp3", transcript: "AudioScript for Recording 2 will be available soon." },
              { id: 603, title: "Recording 3", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/int/st/Unit06Recording03.mp3", transcript: "AudioScript for Recording 3 will be available soon." },
              { id: 604, title: "Recording 4", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/int/st/Unit06Recording04.mp3", transcript: "AudioScript for Recording 4 will be available soon." },
              { id: 605, title: "Recording 5", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/int/st/Unit06Recording05.mp3", transcript: "AudioScript for Recording 5 will be available soon." },
              { id: 606, title: "Recording 6", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/int/st/Unit06Recording06.mp3", transcript: "AudioScript for Recording 6 will be available soon." },
              { id: 607, title: "Recording 7", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/int/st/Unit06Recording07.mp3", transcript: "AudioScript for Recording 7 will be available soon." },
              { id: 608, title: "Recording 8", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/int/st/Unit06Recording08.mp3", transcript: "AudioScript for Recording 8 will be available soon." },
            ],
          },
          {
            id: 7,
            title: "Unit 7",
            recordings: [
              { id: 701, title: "Recording 1", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/int/st/Unit07Recording01.mp3", transcript: "AudioScript for Recording 1 will be available soon." },
              { id: 702, title: "Recording 2", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/int/st/Unit07Recording02.mp3", transcript: "AudioScript for Recording 2 will be available soon." },
              { id: 703, title: "Recording 3", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/int/st/Unit07Recording03.mp3", transcript: "AudioScript for Recording 3 will be available soon." },
              { id: 704, title: "Recording 4", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/int/st/Unit07Recording04.mp3", transcript: "AudioScript for Recording 4 will be available soon." },
              { id: 705, title: "Recording 5", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/int/st/Unit07Recording05.mp3", transcript: "AudioScript for Recording 5 will be available soon." },
              { id: 706, title: "Recording 6", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/int/st/Unit07Recording06.mp3", transcript: "AudioScript for Recording 6 will be available soon." },
              { id: 707, title: "Recording 7", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/int/st/Unit07Recording07.mp3", transcript: "AudioScript for Recording 7 will be available soon." },
              { id: 708, title: "Recording 8", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/int/st/Unit07Recording08.mp3", transcript: "AudioScript for Recording 8 will be available soon." },
            ],
          },
          {
            id: 8,
            title: "Unit 8",
            recordings: [
              { id: 801, title: "Recording 1", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/int/st/Unit08Recording01.mp3", transcript: "AudioScript for Recording 1 will be available soon." },
              { id: 802, title: "Recording 2", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/int/st/Unit08Recording02.mp3", transcript: "AudioScript for Recording 2 will be available soon." },
              { id: 803, title: "Recording 3", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/int/st/Unit08Recording03.mp3", transcript: "AudioScript for Recording 3 will be available soon." },
              { id: 804, title: "Recording 4", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/int/st/Unit08Recording04.mp3", transcript: "AudioScript for Recording 4 will be available soon." },
              { id: 805, title: "Recording 5", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/int/st/Unit08Recording05.mp3", transcript: "AudioScript for Recording 5 will be available soon." },
              { id: 806, title: "Recording 6", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/int/st/Unit08Recording06.mp3", transcript: "AudioScript for Recording 6 will be available soon." },
              { id: 807, title: "Recording 7", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/int/st/Unit08Recording07.mp3", transcript: "AudioScript for Recording 7 will be available soon." },
              { id: 808, title: "Recording 8", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/int/st/Unit08Recording08.mp3", transcript: "AudioScript for Recording 8 will be available soon." },
            ],
          },
          {
            id: 9,
            title: "Unit 9",
            recordings: [
              { id: 901, title: "Recording 1", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/int/st/Unit09Recording01.mp3", transcript: "AudioScript for Recording 1 will be available soon." },
              { id: 902, title: "Recording 2", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/int/st/Unit09Recording02.mp3", transcript: "AudioScript for Recording 2 will be available soon." },
              { id: 903, title: "Recording 3", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/int/st/Unit09Recording03.mp3", transcript: "AudioScript for Recording 3 will be available soon." },
              { id: 904, title: "Recording 4", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/int/st/Unit09Recording04.mp3", transcript: "AudioScript for Recording 4 will be available soon." },
              { id: 905, title: "Recording 5", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/int/st/Unit09Recording05.mp3", transcript: "AudioScript for Recording 5 will be available soon." },
              { id: 906, title: "Recording 6", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/int/st/Unit09Recording06.mp3", transcript: "AudioScript for Recording 6 will be available soon." },
              { id: 907, title: "Recording 7", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/int/st/Unit09Recording07.mp3", transcript: "AudioScript for Recording 7 will be available soon." },
            ],
          },
          {
            id: 10,
            title: "Unit 10",
            recordings: [
              { id: 1001, title: "Recording 1", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/int/st/Unit10Recording01.mp3", transcript: "AudioScript for Recording 1 will be available soon." },
              { id: 1002, title: "Recording 2", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/int/st/Unit10Recording02.mp3", transcript: "AudioScript for Recording 2 will be available soon." },
              { id: 1003, title: "Recording 3", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/int/st/Unit10Recording03.mp3", transcript: "AudioScript for Recording 3 will be available soon." },
              { id: 1004, title: "Recording 4", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/int/st/Unit10Recording04.mp3", transcript: "AudioScript for Recording 4 will be available soon." },
              { id: 1005, title: "Recording 5", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/int/st/Unit10Recording05.mp3", transcript: "AudioScript for Recording 5 will be available soon." },
              { id: 1006, title: "Recording 6", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/int/st/Unit10Recording06.mp3", transcript: "AudioScript for Recording 6 will be available soon." },
              { id: 1007, title: "Recording 7", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/int/st/Unit10Recording07.mp3", transcript: "AudioScript for Recording 7 will be available soon." },
              { id: 1008, title: "Recording 8", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/int/st/Unit10Recording08.mp3", transcript: "AudioScript for Recording 8 will be available soon." },
            ],
          },
        ],
      },
      {
        id: "workbook",
        name: "Workbook",
        type: "recordings",
        icon: "📝",
        units: [],
      },
      {
        id: "video",
        name: "Video",
        type: "video",
        icon: "🎬",
        videos: [
          { id: 8, title: "Unit 1", downloadUrl: "#", size: "82 MB", videoUrl: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/dvd/int/Int_01.mp4", transcript: "My name is Sargy Mann and I'm a painter. I now live in a little town in North Suffolk with my wife Frances. For twenty-five years, I've been registered blind. My desire has always been to make paintings, to make visual metaphors for my experience of reality. In the early seventies, when I was thirty-four, thirty-five, I got cataracts in both my eyes. With each operation my sight was getting worse and worse, until the eye sort of exploded, and that was the total blindness which I had been trying to prepare myself for, for years. The idea of painting when you were totally blind seemed a nonsense to me, and so when I came back from hospital, I remember standing in my studio and thinking, you know, 'now what?' I thought, 'Well I've got this canvas stretched, ready to go, and I've got all this paint, and my brushes, and I thought, 'I wonder what would happen if I give that a go.' So I brush ultramarine up there where the sky was, and I had the most extraordinary sensation. I saw the canvas go blue." },
          { id: 9, title: "Unit 2", downloadUrl: "#", size: "76 MB", videoUrl: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/dvd/int/Int_02.mp4", transcript: "Excuse me, sir, could you follow me, please? Can I just ... I want him followed." },
          { id: 10, title: "Unit 3", downloadUrl: "#", size: "85 MB", videoUrl: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/dvd/int/Int_03.mp4", transcript: "This might look like a bunch of kids messing around in their bedrooms, and well, it is a bunch of kids messing around in their bedrooms, but they have some of the biggest audiences in Britain. And for some of them it's a full-time job. We're talking about YouTube – the billion-dollar company that was founded in 2005. If you're under thirty, it's probably a part of your everyday life. How YouTube can earn people money is that there's something called a partner programme. When you get a few thousand subscribers or just a video that gets a lot of views, YouTube will invite you to put adverts on your video, and then you get – albeit a very tiny proportion – some of the money from the adverts that go to it." },
          { id: 11, title: "Unit 4", downloadUrl: "#", size: "78 MB", videoUrl: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/dvd/int/Int_04.mp4", transcript: "Gavin. Huw Davies. Welcome to Cardiff. Mr Davies. Good to see you again. Oh please, call me Huw. Now, is this your first office of your own? Yeah, it is. Excellent news! I tell you what, call maintenance and get them to stick this on your door. It's a big moment. Aw, cheers. Thanks! Now, I'll take you round in a bit, show you what's what and who's who. Did you get your welcome pack? Er … yeah. I think so. Excellent news. Get that. Could be important. Phone system: real easy. Boom, boom, and then Line 1. Go." },
          { id: 12, title: "Unit 5", downloadUrl: "#", size: "92 MB", videoUrl: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/dvd/int/Int_05.mp4", transcript: "Tonight: Is a Peugeot faster than two men? Here it is. It's called the 207 and it's Peugeot's biggest small car yet. As we can see, it's a very pretty car, but is it any good? I'm going to test this ginormous city car on the streets of Liverpool. And to spur me on a bit, I'm going to have a race, and it's against the latest French development in urban transport solutions. A couple of young men in silly trousers. Are you ready? Ready. Yeah. Three ... two ... one ... go! I should probably explain that these are not just any young men. They are masters of something called parkour." },
          { id: 13, title: "Unit 6", downloadUrl: "#", size: "88 MB", videoUrl: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/dvd/int/Int_06.mp4", transcript: "… Oh, and Mel called, asked if you've got the ring. Just picked it up from the jewellers. Could you call her? Absolutely. Was there something else? I just wondered if I could have a little look at it. Oh! Here. Help yourself. Oh. It's lovely! It's been in Mel's family for 150 years. They have this rather charming tradition where they pass it down from generation to generation. Eve? What is it? Oh, I'm sorry. I always get like this about weddings. Oh, don't cry. I always wanted a fairytale wedding of my own. Well, there's still time. Do you really think so? Yes! I don't think so. Just you believe it. One day, you'll have a ring just like this on your finger." },
          { id: 14, title: "Unit 7", downloadUrl: "#", size: "95 MB", videoUrl: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/dvd/int/Int_07.mp4", transcript: "This is a hero's welcome. British tennis player Andy Murray is on his way home to visit the town where it all began. On the bus, Andy's feeling nervous that not many people will turn up. … But he didn't have to worry! Nearly twenty thousand people are here on the streets of Dunblane to greet him. Andy left his home in Scotland when he was just fifteen years old, to move to Spain and concentrate on professional tennis training. He worked hard and his efforts have brought him huge success. Andy Murray won a gold medal at the Olympics in 2012 and won the US Open that year, too. He has also won Wimbledon, which is any British tennis player's ultimate dream." },
          { id: 15, title: "Unit 8", downloadUrl: "#", size: "102 MB", videoUrl: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/dvd/int/Int_08.mp4", transcript: "My name's Bruce Parry. I've been travelling to some of the world's most remote places to see how people there live, and how they're adjusting to a rapidly changing world. I believe there's only one way to really understand another culture, and that's to experience it first hand, to become for a short while, one of the tribe. After four days at sea, we sight a speck of land on the horizon. Half a mile wide, seventy-five miles from its nearest neighbour. This, finally, is my first sighting of the Island of Anuta. How do people survive in such an isolated place? And could this really be paradise on Earth?" },
          { id: 16, title: "Unit 9", downloadUrl: "#", size: "90 MB", videoUrl: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/dvd/int/Int_09.mp4", transcript: "Unit 9 video content - transcript to be added." },
          { id: 17, title: "Unit 10", downloadUrl: "#", size: "98 MB", videoUrl: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/dvd/int/Int_10.mp4", transcript: "Winter in the Arctic. The northern lights flicker across the sky. It's a land of continuous night, where temperatures fall to minus forty. Polar bears are busy, hunting for seals on the frozen sea. But the long night is coming to an end. In February, the sun rises for the first time in four months. In the coming weeks, the strength of the sun will power an enormous change, but for now its rays offer only a little warmth. At the height of summer, even the permanent ice caps are touched by the power of the sun. As July draws on, the great melt reaches its peak." },
        ],
      },
      {
        id: "books",
        name: "Books",
        type: "books",
        icon: "📚",
        books: [
          { id: 8, title: "Intermediate Grammar in Use", downloadUrl: "#", format: "PDF" },
          { id: 9, title: "Idioms and Expressions", downloadUrl: "#", format: "PDF" },
        ],
      },
    ],
  },
  {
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
          { id: 18, title: "Negotiations & Discussions", audioSrc: "https://www2.cs.uic.edu/~i101/SoundFiles/StarWars60.wav", transcript: "Let's negotiate the terms. What are your requirements? We need better conditions. I understand your position. Perhaps we can compromise. What do you propose? Let me make a counteroffer." },
          { id: 19, title: "Cultural Topics", audioSrc: "https://www2.cs.uic.edu/~i101/SoundFiles/StarWars60.wav", transcript: "Different cultures have unique traditions. In my country, we celebrate many festivals. Tell me about your customs. That's fascinating. Cultural exchange enriches our understanding. I completely agree." },
        ],
      },
      {
        id: "workbook",
        name: "Workbook",
        type: "music",
        icon: "📝",
        lessons: [
          { id: 20, title: "Complex Descriptions", audioSrc: "https://www2.cs.uic.edu/~i101/SoundFiles/StarWars60.wav", transcript: "The building is remarkably modern. Its architecture is stunning. The interior design is sophisticated. Every detail has been carefully considered. The atmosphere is both elegant and welcoming." },
          { id: 21, title: "Arguments & Debates", audioSrc: "https://www2.cs.uic.edu/~i101/SoundFiles/StarWars60.wav", transcript: "I'd like to argue that technology benefits society. On the contrary, it has some drawbacks. Let me present evidence. Your points are valid, but consider this. We must weigh the pros and cons carefully." },
        ],
      },
      {
        id: "video",
        name: "Video",
        type: "video",
        icon: "🎬",
        videos: [
          { id: 10, title: "Advanced Conversations", downloadUrl: "#", size: "89 MB", transcript: "Take your conversation skills to the next level. This video focuses on nuanced discussions, expressing complex ideas, using advanced vocabulary naturally, and understanding subtle meanings. We'll practice debates, negotiations, and sophisticated dialogue techniques." },
          { id: 11, title: "Cultural Communication", downloadUrl: "#", size: "94 MB", transcript: "Understanding cultural differences is key to effective communication. Learn about communication styles, body language, cultural sensitivities, and how to adapt your language for different cultural contexts. We'll explore idioms, customs, and cross-cultural communication strategies." },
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
  },
  {
    id: "upper-intermediate",
    name: "Upper-Intermediate",
    description: "Master the language",
    icon: "🎓",
    gradient: "accent",
    sections: [
      {
        id: "students-book",
        name: "Student's Book",
        type: "music",
        icon: "📖",
        lessons: [
          { id: 22, title: "Academic Discussions", audioSrc: "https://www2.cs.uic.edu/~i101/SoundFiles/StarWars60.wav", transcript: "According to recent research, the hypothesis suggests. The data indicates a correlation. We must analyze the methodology critically. The findings are statistically significant. Further investigation is warranted." },
          { id: 23, title: "Formal Presentations", audioSrc: "https://www2.cs.uic.edu/~i101/SoundFiles/StarWars60.wav", transcript: "Good afternoon, ladies and gentlemen. Today I'll be presenting our quarterly results. As you can see from this chart. The implications are considerable. To summarize the key points. Thank you for your attention." },
        ],
      },
      {
        id: "workbook",
        name: "Workbook",
        type: "music",
        icon: "📝",
        lessons: [
          { id: 24, title: "Critical Analysis", audioSrc: "https://www2.cs.uic.edu/~i101/SoundFiles/StarWars60.wav", transcript: "Upon closer examination, we discover. The author's argument lacks sufficient evidence. Nevertheless, certain aspects merit consideration. The underlying assumptions require scrutiny. We must evaluate objectively." },
          { id: 25, title: "Nuanced Expressions", audioSrc: "https://www2.cs.uic.edu/~i101/SoundFiles/StarWars60.wav", transcript: "It could be argued that. To some extent, this appears valid. Conversely, one might contend. The situation is rather complex. There are subtle distinctions to consider. The matter remains somewhat ambiguous." },
        ],
      },
      {
        id: "video",
        name: "Video",
        type: "video",
        icon: "🎬",
        videos: [
          { id: 12, title: "Academic Presentation Skills", downloadUrl: "#", size: "105 MB", transcript: "Master academic and professional presentations. Learn how to structure presentations effectively, use visual aids, engage your audience, handle questions, and deliver with confidence. We'll cover formal language, citation methods, and presentation techniques used in academic and professional settings." },
          { id: 13, title: "Advanced Debate Techniques", downloadUrl: "#", size: "98 MB", transcript: "Develop advanced argumentation and debate skills. This lesson teaches logical reasoning, constructing persuasive arguments, countering opposing views, and using rhetorical devices effectively. Perfect for academic debates, business negotiations, and articulating complex viewpoints." },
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
  },
];
