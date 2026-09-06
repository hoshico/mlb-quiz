interface ResultSummaryProps {
	score: number;
	total: number;
}

export function ResultSummary({ score, total }: ResultSummaryProps) {
	const percent = total > 0 ? Math.round((score / total) * 100) : 0;
	const message =
		percent === 100
			? "パーフェクト！"
			: percent >= 60
				? "ナイスプレー！"
				: "もう一度挑戦してみよう";

	return (
		<div className="text-center">
			<p className="island-kicker mb-2">Result</p>
			<p className="display-title mb-2 text-6xl font-bold text-[var(--sea-ink)]">
				{score}
				<span className="text-2xl font-semibold text-[var(--sea-ink-soft)]">
					{" "}
					/ {total}
				</span>
			</p>
			<p className="text-base text-[var(--sea-ink-soft)]">
				{message}（正答率 {percent}%）
			</p>
		</div>
	);
}
