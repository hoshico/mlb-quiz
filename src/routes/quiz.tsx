import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import {
	ChoiceButton,
	type ChoiceStatus,
} from "#/components/quiz/ChoiceButton.tsx";
import { QuizProgress } from "#/components/quiz/QuizProgress.tsx";
import { pickQuestions } from "#/data/questions.ts";

const QUESTION_COUNT = 3;

export const Route = createFileRoute("/quiz")({ component: Quiz });

function Quiz() {
	const navigate = useNavigate();
	const [questions] = useState(() => pickQuestions(QUESTION_COUNT));
	const [currentIndex, setCurrentIndex] = useState(0);
	const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
	const [score, setScore] = useState(0);

	const question = questions[currentIndex];
	const isLast = currentIndex === questions.length - 1;
	const answered = selectedIndex !== null;

	function handleSelect(index: number) {
		if (answered) return;
		setSelectedIndex(index);
		if (index === question.answerIndex) {
			setScore((s) => s + 1);
		}
	}

	function handleNext() {
		if (isLast) {
			navigate({ to: "/result", search: { score, total: questions.length } });
			return;
		}
		setCurrentIndex((i) => i + 1);
		setSelectedIndex(null);
	}

	return (
		<main className="page-wrap px-4 pb-8 pt-14">
			<section className="island-shell rise-in rounded-[2rem] px-6 py-10 sm:px-10 sm:py-14">
				<QuizProgress current={currentIndex + 1} total={questions.length} />

				<h1 className="display-title mb-6 text-2xl font-bold text-[var(--sea-ink)] sm:text-3xl">
					{question.prompt}
				</h1>

				<div className="flex flex-col gap-3">
					{question.choices.map((choice, index) => {
						let status: ChoiceStatus = "idle";
						if (answered) {
							if (index === question.answerIndex) {
								status = "correct";
							} else if (index === selectedIndex) {
								status = "incorrect";
							}
						}
						return (
							<ChoiceButton
								key={`${question.id}-${choice}`}
								label={choice}
								status={status}
								disabled={answered}
								onClick={() => handleSelect(index)}
							/>
						);
					})}
				</div>

				{answered && (
					<button
						type="button"
						onClick={handleNext}
						className="mt-8 inline-flex items-center justify-center rounded-full bg-[linear-gradient(90deg,var(--lagoon),var(--palm))] px-8 py-3 text-base font-semibold text-white shadow-[0_12px_28px_rgba(47,106,74,0.28)] transition hover:-translate-y-0.5"
					>
						{isLast ? "結果を見る" : "次の問題へ"}
					</button>
				)}
			</section>
		</main>
	);
}
