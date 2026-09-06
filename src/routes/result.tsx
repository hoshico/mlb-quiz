import { createFileRoute, Link, redirect } from "@tanstack/react-router";
import { z } from "zod";
import { ResultSummary } from "#/components/quiz/ResultSummary.tsx";

const resultSearchSchema = z.object({
	score: z.number().int().min(0),
	total: z.number().int().min(0),
});

const INVALID_SEARCH = { score: 0, total: 0 };

export const Route = createFileRoute("/result")({
	validateSearch: (search: Record<string, unknown>) => {
		const parsed = resultSearchSchema.safeParse(search);
		return parsed.success ? parsed.data : INVALID_SEARCH;
	},
	beforeLoad: ({ search }) => {
		if (search.total < 1 || search.score > search.total) {
			throw redirect({ to: "/" });
		}
	},
	component: Result,
});

function Result() {
	const { score, total } = Route.useSearch();

	return (
		<main className="page-wrap px-4 pb-8 pt-14">
			<section className="island-shell rise-in rounded-[2rem] px-6 py-14 sm:px-10 sm:py-20">
				<ResultSummary score={score} total={total} />
				<div className="mt-8 flex flex-wrap justify-center gap-3">
					<Link
						to="/quiz"
						className="inline-flex items-center justify-center rounded-full bg-[linear-gradient(90deg,var(--lagoon),var(--palm))] px-8 py-3 text-base font-semibold text-white no-underline shadow-[0_12px_28px_rgba(47,106,74,0.28)] transition hover:-translate-y-0.5"
					>
						もう一度挑戦する
					</Link>
					<Link
						to="/"
						className="inline-flex items-center justify-center rounded-full border border-[rgba(23,58,64,0.2)] bg-white/50 px-8 py-3 text-base font-semibold text-[var(--sea-ink)] no-underline transition hover:-translate-y-0.5 hover:border-[rgba(23,58,64,0.35)]"
					>
						トップに戻る
					</Link>
				</div>
			</section>
		</main>
	);
}
