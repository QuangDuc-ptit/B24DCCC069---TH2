export const getChoiceLabel = (choice: string, locale: string): string => {
	const labels: { [key: string]: { [key: string]: string } } = {
		keo: { 'vi-VN': 'Kéo', 'en-US': 'Scissors' },
		bua: { 'vi-VN': 'Búa', 'en-US': 'Rock' },
		bao: { 'vi-VN': 'Bao', 'en-US': 'Paper' },
	};
	return labels[choice]?.[locale] || choice;
};

export const getResultLabel = (result: string, locale: string): string => {
	const labels: { [key: string]: { [key: string]: string } } = {
		win: { 'vi-VN': 'Thắng', 'en-US': 'Win' },
		lose: { 'vi-VN': 'Thua', 'en-US': 'Lose' },
		draw: { 'vi-VN': 'Hòa', 'en-US': 'Draw' },
	};
	return labels[result]?.[locale] || result;
};

export const getResultColor = (result: string): string => {
	const colors: { [key: string]: string } = {
		win: '#52c41a',
		lose: '#ff4d4f',
		draw: '#faad14',
	};
	return colors[result] || '#1890ff';
};
