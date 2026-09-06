export interface Question {
	id: string;
	prompt: string;
	choices: [string, string, string, string];
	answerIndex: 0 | 1 | 2 | 3;
}
