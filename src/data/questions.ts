import type { Question } from "./types.ts";

export const questions: Question[] = [
	{
		id: "innings",
		prompt: "MLBの公式戦は基本的に何イニング制で行われる？",
		choices: ["7イニング", "9イニング", "11イニング", "12イニング"],
		answerIndex: 1,
	},
	{
		id: "base-distance",
		prompt: "塁間（一塁から二塁など）の距離は何フィート？",
		choices: ["60フィート", "75フィート", "90フィート", "100フィート"],
		answerIndex: 2,
	},
	{
		id: "fielders",
		prompt: "守備につく選手は何人？",
		choices: ["8人", "9人", "10人", "11人"],
		answerIndex: 1,
	},
	{
		id: "most-ws-titles",
		prompt: "ワールドシリーズ通算優勝回数が最も多い球団は？",
		choices: [
			"ボストン・レッドソックス",
			"セントルイス・カージナルス",
			"ニューヨーク・ヤンキース",
			"ロサンゼルス・ドジャース",
		],
		answerIndex: 2,
	},
	{
		id: "ruth-team",
		prompt: "ベーブ・ルースが数々のホームラン記録を打ち立てた球団は？",
		choices: [
			"ボストン・レッドソックス",
			"ニューヨーク・ヤンキース",
			"ボルティモア・オリオールズ",
			"アトランタ・ブレーブス",
		],
		answerIndex: 1,
	},
	{
		id: "dh-league",
		prompt: "指名打者（DH）制度が1973年に最初に導入されたリーグは？",
		choices: [
			"ナショナルリーグ",
			"アメリカンリーグ",
			"パシフィックリーグ",
			"マイナーリーグ",
		],
		answerIndex: 1,
	},
	{
		id: "perfect-game-outs",
		prompt:
			"パーフェクトゲームを達成するには相手打者を最少何人アウトにする必要がある？",
		choices: ["24人", "27人", "30人", "33人"],
		answerIndex: 1,
	},
	{
		id: "ws-format",
		prompt: "ワールドシリーズは何勝先取したチームが優勝となる？",
		choices: ["3勝", "4勝", "5勝", "7勝"],
		answerIndex: 1,
	},
	{
		id: "mound-distance",
		prompt: "本塁からピッチャープレートまでの距離は？",
		choices: ["55フィート", "60フィート6インチ", "65フィート", "70フィート"],
		answerIndex: 1,
	},
	{
		id: "draft",
		prompt: "MLB球団が新人選手を指名するアマチュア選抜制度を何と呼ぶ？",
		choices: [
			"ウェーバー",
			"ドラフト会議",
			"トレードデッドライン",
			"ルール5ドラフト",
		],
		answerIndex: 1,
	},
	{
		id: "bonds-record",
		prompt: "バリー・ボンズが持つシーズン最多本塁打記録は何本？",
		choices: ["66本", "70本", "73本", "80本"],
		answerIndex: 2,
	},
	{
		id: "ichiro-hits",
		prompt: "イチローが2004年に樹立したシーズン最多安打記録は何本？",
		choices: ["250安打", "257安打", "262安打", "270安打"],
		answerIndex: 2,
	},
	{
		id: "ohtani-2021-mvp",
		prompt: "大谷翔平が2021年にア・リーグMVPを受賞した際の所属球団は？",
		choices: [
			"ロサンゼルス・ドジャース",
			"ロサンゼルス・エンゼルス",
			"シアトル・マリナーズ",
			"テキサス・レンジャーズ",
		],
		answerIndex: 1,
	},
	{
		id: "two-leagues",
		prompt: "MLBを構成する2つのリーグの正しい組み合わせは？",
		choices: [
			"アメリカンリーグとナショナルリーグ",
			"イースタンリーグとウエスタンリーグ",
			"メジャーリーグとマイナーリーグ",
			"ナショナルリーグとパシフィックリーグ",
		],
		answerIndex: 0,
	},
	{
		id: "triple-play",
		prompt: "「トリプルプレー」は1つのプレーで何個のアウトを取ることを指す？",
		choices: ["1つ", "2つ", "3つ", "4つ"],
		answerIndex: 2,
	},
	{
		id: "full-count",
		prompt:
			"バッターが「フルカウント」になるのはボールとストライクがそれぞれ何個の時？",
		choices: [
			"2ボール2ストライク",
			"3ボール1ストライク",
			"3ボール2ストライク",
			"2ボール1ストライク",
		],
		answerIndex: 2,
	},
	{
		id: "outs-per-inning",
		prompt:
			"1イニングの片方の攻撃で、守備側が奪えるとチェンジになるアウト数は？",
		choices: ["2つ", "3つ", "4つ", "5つ"],
		answerIndex: 1,
	},
	{
		id: "fenway-park",
		prompt: "フェンウェイ・パークを本拠地とする球団は？",
		choices: [
			"ニューヨーク・ヤンキース",
			"ボストン・レッドソックス",
			"シカゴ・カブス",
			"ロサンゼルス・ドジャース",
		],
		answerIndex: 1,
	},
	{
		id: "wrigley-field",
		prompt: "リグレー・フィールドを本拠地とする球団は？",
		choices: [
			"シカゴ・カブス",
			"シカゴ・ホワイトソックス",
			"ミルウォーキー・ブルワーズ",
			"セントルイス・カージナルス",
		],
		answerIndex: 0,
	},
	{
		id: "yankee-stadium",
		prompt: "ヤンキー・スタジアムを本拠地とする球団は？",
		choices: [
			"ニューヨーク・メッツ",
			"ボストン・レッドソックス",
			"ニューヨーク・ヤンキース",
			"フィラデルフィア・フィリーズ",
		],
		answerIndex: 2,
	},
	{
		id: "ball-stitches",
		prompt: "MLB公式球の縫い目の数は？",
		choices: ["100", "104", "108", "112"],
		answerIndex: 2,
	},
];

export function pickQuestions(count: number): Question[] {
	const shuffled = [...questions].sort(() => Math.random() - 0.5);
	return shuffled.slice(0, count);
}
