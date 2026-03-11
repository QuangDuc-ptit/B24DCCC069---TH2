declare module OanTuTti {
	export interface Record {
		id: number;
		playerChoice: string;
		computerChoice: string;
		result: 'win' | 'lose' | 'draw';
		timestamp: string;
	}
}
