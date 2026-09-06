import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
	return (
		<main className="page-wrap px-4 pb-8 pt-14">
			<section className="island-shell rise-in relative overflow-hidden rounded-[2rem] px-6 py-14 text-center sm:px-10 sm:py-20">
				<div className="pointer-events-none absolute -left-20 -top-24 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(79,184,178,0.32),transparent_66%)]" />
				<div className="pointer-events-none absolute -bottom-20 -right-20 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(47,106,74,0.18),transparent_66%)]" />
				<p className="island-kicker mb-3">MLB Trivia</p>
				<h1 className="display-title mb-5 text-4xl leading-[1.05] font-bold tracking-tight text-[var(--sea-ink)] sm:text-6xl">
					MLBクイズに挑戦しよう
				</h1>
				<p className="mx-auto mb-8 max-w-xl text-base text-[var(--sea-ink-soft)] sm:text-lg">
					全3問の4択クイズで、あなたのMLB知識を試してみよう。
				</p>
				<Link
					to="/quiz"
					className="inline-flex items-center justify-center rounded-full bg-[linear-gradient(90deg,var(--lagoon),var(--palm))] px-8 py-3 text-base font-semibold text-white no-underline shadow-[0_12px_28px_rgba(47,106,74,0.28)] transition hover:-translate-y-0.5"
				>
					はじめる
				</Link>
			</section>
		</main>
	);
}
