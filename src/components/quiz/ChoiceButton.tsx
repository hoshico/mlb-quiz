import { cn } from "#/lib/utils.ts";

export type ChoiceStatus = "idle" | "correct" | "incorrect";

interface ChoiceButtonProps {
	label: string;
	status: ChoiceStatus;
	disabled?: boolean;
	onClick: () => void;
}

export function ChoiceButton({
	label,
	status,
	disabled,
	onClick,
}: ChoiceButtonProps) {
	return (
		<button
			type="button"
			onClick={onClick}
			disabled={disabled}
			className={cn(
				"w-full rounded-xl border px-4 py-3 text-left text-sm font-medium transition disabled:cursor-not-allowed",
				status === "idle" &&
					"border-[var(--line)] bg-white/60 text-[var(--sea-ink)] hover:border-[var(--lagoon-deep)] hover:bg-white/90 dark:bg-white/5 dark:hover:bg-white/10",
				status === "correct" &&
					"border-[var(--palm)] bg-[rgba(47,106,74,0.14)] text-[var(--palm)]",
				status === "incorrect" &&
					"border-red-400 bg-red-50 text-red-600 dark:border-red-500/60 dark:bg-red-950/40 dark:text-red-400",
			)}
		>
			{label}
		</button>
	);
}
