interface QuizProgressProps {
	current: number;
	total: number;
}

export function QuizProgress({ current, total }: QuizProgressProps) {
	const percent = Math.round((current / total) * 100);

	return (
		<div className="mb-6">
			<div className="mb-2 flex items-center justify-between text-sm font-semibold text-[var(--sea-ink-soft)]">
				<span>
					Question {current} / {total}
				</span>
				<span>{percent}%</span>
			</div>
			<div className="h-2 w-full overflow-hidden rounded-full bg-[var(--line)]">
				<div
					className="h-full rounded-full bg-[linear-gradient(90deg,var(--lagoon),var(--palm))] transition-all duration-300"
					style={{ width: `${percent}%` }}
				/>
			</div>
		</div>
	);
}
