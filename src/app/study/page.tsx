import { QuizCard } from "@/components/quiz-card";

export default function StudyPage() {
  return (
    <section className="grid gap-6">
      <h2 className="text-2xl font-semibold text-brand-800">Study mode</h2>
      <QuizCard />
    </section>
  );
}
