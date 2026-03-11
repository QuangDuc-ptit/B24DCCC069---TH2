import { useState } from 'react';

export default () => {
	const [gameHistory, setGameHistory] = useState<OanTuTti.Record[]>([]);
	const [totalWins, setTotalWins] = useState(0);
	const [totalLosses, setTotalLosses] = useState(0);
	const [totalDraws, setTotalDraws] = useState(0);

	const playGame = (playerChoice: string) => {
		const choices = ['keo', 'bua', 'bao'];
		const computerChoice = choices[Math.floor(Math.random() * choices.length)];

		let result: 'win' | 'lose' | 'draw';

		if (playerChoice === computerChoice) {
			result = 'draw';
		} else if (
			(playerChoice === 'keo' && computerChoice === 'bao') ||
			(playerChoice === 'bua' && computerChoice === 'keo') ||
			(playerChoice === 'bao' && computerChoice === 'bua')
		) {
			result = 'win';
		} else {
			result = 'lose';
		}

		const newRecord: OanTuTti.Record = {
			id: gameHistory.length + 1,
			playerChoice,
			computerChoice,
			result,
			timestamp: new Date().toLocaleString(),
		};

		setGameHistory([newRecord, ...gameHistory]);

		if (result === 'win') {
			setTotalWins(totalWins + 1);
		} else if (result === 'lose') {
			setTotalLosses(totalLosses + 1);
		} else {
			setTotalDraws(totalDraws + 1);
		}

		return newRecord;
	};

	const resetGame = () => {
		setGameHistory([]);
		setTotalWins(0);
		setTotalLosses(0);
		setTotalDraws(0);
	};

	return {
		gameHistory,
		totalWins,
		totalLosses,
		totalDraws,
		playGame,
		resetGame,
		setGameHistory,
	};
};
