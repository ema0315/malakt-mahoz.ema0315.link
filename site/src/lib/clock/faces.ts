export type Kind = 'pomodoro' | 'timer';

const COMMON = ['ring', 'analog', 'dots', 'segments', 'flip', 'roman', 'kanji', 'minimal'] as const;
export const FACES = { pomodoro: [...COMMON, 'tomato'], timer: [...COMMON, 'hourglass'] } as const;
export type Face = (typeof FACES)[Kind][number];

export const isFace = (kind: Kind, value: unknown): value is Face => (FACES[kind] as readonly unknown[]).includes(value);

export function hands(secs: number, countdown: boolean): [number, number] {
	const minute = (Math.max(0, secs) % 3600) / 3600;
	const second = (Math.max(0, secs) % 60) / 60;
	return countdown ? [(1 - minute) % 1, (1 - second) % 1] : [minute, second];
}

export function roman(n: number): string {
	const parts: [number, string][] = [[10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']];
	let out = '';
	for (const [value, text] of parts) {
		while (n >= value) {
			out += text;
			n -= value;
		}
	}
	return out;
}

export function kanji(n: number): string {
	if (n <= 0) return '〇';
	const digits = ['', '一', '二', '三', '四', '五', '六', '七', '八', '九'];
	const units: [number, string][] = [[1000, '千'], [100, '百'], [10, '十'], [1, '']];
	let out = '';
	for (const [unit, name] of units) {
		const d = Math.floor(n / unit) % 10;
		if (d === 0) continue;
		if (d > 1 || unit === 1) out += digits[d];
		out += name;
	}
	return out;
}

export const SEGMENTS: Record<string, string> = {
	'0': 'abcdef', '1': 'bc', '2': 'abdeg', '3': 'abcdg', '4': 'bcfg', '5': 'acdfg', '6': 'acdefg', '7': 'abc', '8': 'abcdefg', '9': 'abcdfg'
};

export const DOTS: Record<string, string[]> = {
	'0': ['01110', '10001', '10011', '10101', '11001', '10001', '01110'],
	'1': ['00100', '01100', '00100', '00100', '00100', '00100', '01110'],
	'2': ['01110', '10001', '00001', '00010', '00100', '01000', '11111'],
	'3': ['11110', '00001', '00001', '01110', '00001', '00001', '11110'],
	'4': ['00010', '00110', '01010', '10010', '11111', '00010', '00010'],
	'5': ['11111', '10000', '11110', '00001', '00001', '10001', '01110'],
	'6': ['00110', '01000', '10000', '11110', '10001', '10001', '01110'],
	'7': ['11111', '00001', '00010', '00100', '01000', '01000', '01000'],
	'8': ['01110', '10001', '10001', '01110', '10001', '10001', '01110'],
	'9': ['01110', '10001', '10001', '01111', '00001', '00010', '01100']
};
