import { useState } from "react";
import { LevelCard } from "@/components/LevelCard";
import { SectionList } from "@/components/SectionList";
import { LessonList } from "@/components/LessonList";
import { RecordingsList } from "@/components/RecordingsList";
import { VideoList } from "@/components/VideoList";
import { BookList } from "@/components/BookList";
import { AudioPlayer } from "@/components/AudioPlayer";
import { levels, Level, Lesson, Section } from "@/data/lessons";
import { Button } from "@/components/ui/button";
import { ArrowLeft, BookOpen } from "lucide-react";

type View = "home" | "sections" | "lessons" | "recordings" | "videos" | "books" | "player";

const Index = () => {
  const [currentView, setCurrentView] = useState<View>("home");
  const [selectedLevel, setSelectedLevel] = useState<Level | null>(null);
  const [selectedSection, setSelectedSection] = useState<Section | null>(null);
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);
  const [currentLessonIndex, setCurrentLessonIndex] = useState(0);
  const [selectedUnitId, setSelectedUnitId] = useState<number | null>(null);

  const handleLevelSelect = (level: Level) => {
    setSelectedLevel(level);
    setCurrentView("sections");
  };

  const handleSectionSelect = (section: Section) => {
    setSelectedSection(section);
    if (section.type === "music") {
      setCurrentView("lessons");
    } else if (section.type === "recordings") {
      setCurrentView("recordings");
    } else if (section.type === "video") {
      setCurrentView("videos");
    } else if (section.type === "books") {
      setCurrentView("books");
    }
  };

  const handleRecordingSelect = (lesson: Lesson, unitId: number) => {
    setSelectedUnitId(unitId);
    const unit = selectedSection?.units?.find(u => u.id === unitId);
    if (unit) {
      const lessonIndex = unit.recordings.findIndex((l) => l.id === lesson.id);
      setCurrentLessonIndex(lessonIndex);
      setSelectedLesson(lesson);
      setCurrentView("player");
    }
  };

  const handleLessonSelect = (lesson: Lesson) => {
    if (selectedSection?.lessons) {
      const lessonIndex = selectedSection.lessons.findIndex((l) => l.id === lesson.id);
      setCurrentLessonIndex(lessonIndex);
      setSelectedLesson(lesson);
      setCurrentView("player");
    }
  };

  const handleNext = () => {
    if (selectedUnitId !== null && selectedSection?.units) {
      const unit = selectedSection.units.find(u => u.id === selectedUnitId);
      if (unit && currentLessonIndex < unit.recordings.length - 1) {
        const nextLesson = unit.recordings[currentLessonIndex + 1];
        setCurrentLessonIndex(currentLessonIndex + 1);
        setSelectedLesson(nextLesson);
      }
    } else if (selectedSection?.lessons && currentLessonIndex < selectedSection.lessons.length - 1) {
      const nextLesson = selectedSection.lessons[currentLessonIndex + 1];
      setCurrentLessonIndex(currentLessonIndex + 1);
      setSelectedLesson(nextLesson);
    }
  };

  const handlePrevious = () => {
    if (selectedUnitId !== null && selectedSection?.units) {
      const unit = selectedSection.units.find(u => u.id === selectedUnitId);
      if (unit && currentLessonIndex > 0) {
        const prevLesson = unit.recordings[currentLessonIndex - 1];
        setCurrentLessonIndex(currentLessonIndex - 1);
        setSelectedLesson(prevLesson);
      }
    } else if (selectedSection?.lessons && currentLessonIndex > 0) {
      const prevLesson = selectedSection.lessons[currentLessonIndex - 1];
      setCurrentLessonIndex(currentLessonIndex - 1);
      setSelectedLesson(prevLesson);
    }
  };

  const handleBack = () => {
    if (currentView === "player") {
      if (selectedUnitId !== null) {
        setCurrentView("recordings");
      } else {
        setCurrentView("lessons");
      }
    } else if (currentView === "lessons" || currentView === "recordings" || currentView === "videos" || currentView === "books") {
      setCurrentView("sections");
    } else if (currentView === "sections") {
      setCurrentView("home");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/20">
      <div className="max-w-2xl mx-auto px-4 py-8">
        {currentView === "home" && (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <div className="flex items-center justify-center gap-2 mb-3">
                <BookOpen className="h-8 w-8 text-primary" />
                <h1 className="text-3xl font-bold text-foreground">English Audio</h1>
              </div>
              <p className="text-muted-foreground">Choose your level and start learning</p>
            </div>

            <div className="grid gap-4">
              {levels.map((level) => (
                <LevelCard
                  key={level.id}
                  level={level.name}
                  description={level.description}
                  icon={level.icon}
                  gradient={level.gradient}
                  onClick={() => handleLevelSelect(level)}
                />
              ))}
            </div>
          </div>
        )}

        {currentView === "sections" && selectedLevel && (
          <SectionList
            level={selectedLevel.name}
            sections={selectedLevel.sections}
            onSelectSection={handleSectionSelect}
            onBack={handleBack}
          />
        )}

        {currentView === "lessons" && selectedSection && selectedLevel && (
          <LessonList
            level={selectedLevel.name}
            lessons={selectedSection.lessons || []}
            onSelectLesson={handleLessonSelect}
            onBack={handleBack}
          />
        )}

        {currentView === "recordings" && selectedSection && selectedLevel && (
          <RecordingsList
            level={selectedLevel.name}
            sectionName={selectedSection.name}
            units={selectedSection.units || []}
            onSelectLesson={handleRecordingSelect}
            onBack={handleBack}
          />
        )}

        {currentView === "videos" && selectedSection && selectedLevel && (
          <VideoList
            level={selectedLevel.name}
            videos={selectedSection.videos || []}
            onBack={handleBack}
          />
        )}

        {currentView === "books" && selectedSection && selectedLevel && (
          <BookList
            level={selectedLevel.name}
            books={selectedSection.books || []}
            onBack={handleBack}
          />
        )}

        {currentView === "player" && selectedLesson && selectedLevel && selectedSection && (
          <div className="space-y-4">
            <div className="flex items-center gap-3 mb-6">
              <Button
                variant="ghost"
                size="icon"
                onClick={handleBack}
                className="h-10 w-10"
              >
                <ArrowLeft className="h-6 w-6" />
              </Button>
              <div>
                <p className="text-sm text-muted-foreground">{selectedLevel.name}</p>
                <h2 className="text-xl font-bold text-foreground">
                  {selectedUnitId !== null 
                    ? `Recording ${currentLessonIndex + 1} of ${selectedSection.units?.find(u => u.id === selectedUnitId)?.recordings.length || 0}`
                    : `Lesson ${currentLessonIndex + 1} of ${selectedSection.lessons?.length || 0}`
                  }
                </h2>
              </div>
            </div>

            <AudioPlayer
              title={selectedLesson.title}
              audioSrc={selectedLesson.audioSrc}
              transcript={selectedLesson.transcript}
              onNext={
                selectedUnitId !== null
                  ? currentLessonIndex < (selectedSection.units?.find(u => u.id === selectedUnitId)?.recordings.length || 0) - 1 ? handleNext : undefined
                  : currentLessonIndex < (selectedSection.lessons?.length || 0) - 1 ? handleNext : undefined
              }
              onPrevious={currentLessonIndex > 0 ? handlePrevious : undefined}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default Index;
