import { Button, Card, Col, Row, Space, Statistic, Table, Tag } from 'antd';
import { useEffect } from 'react';
import { useModel, useIntl } from 'umi';
import type { IColumn } from '@/components/Table/typing';
import { getChoiceLabel, getResultLabel, getResultColor } from '@/services/OanTuTti';
import styles from './style.less';

const OanTuTti = () => {
	const intl = useIntl();
	const { gameHistory, totalWins, totalLosses, totalDraws, playGame, resetGame } = useModel('oantutti');

	useEffect(() => {
		// Load game history from localStorage if exists
		const savedHistory = localStorage.getItem('oantutti_history');
		if (savedHistory) {
			JSON.parse(savedHistory);
			// You can restore if needed
		}
	}, []);

	const handlePlayGame = (choice: string) => {
		playGame(choice);
	};

	const handleReset = () => {
		resetGame();
		localStorage.removeItem('oantutti_history');
	};

	const columns: IColumn<OanTuTti.Record>[] = [
		{
			title: intl.formatMessage({ id: 'oantutti.round' }),
			dataIndex: 'id',
			key: 'id',
			width: 80,
			align: 'center',
		},
		{
			title: intl.formatMessage({ id: 'oantutti.playerChoice' }),
			dataIndex: 'playerChoice',
			key: 'playerChoice',
			width: 120,
			render: (text) => getChoiceLabel(text, intl.locale),
		},
		{
			title: intl.formatMessage({ id: 'oantutti.computerChoice' }),
			dataIndex: 'computerChoice',
			key: 'computerChoice',
			width: 120,
			render: (text) => getChoiceLabel(text, intl.locale),
		},
		{
			title: intl.formatMessage({ id: 'oantutti.result' }),
			dataIndex: 'result',
			key: 'result',
			width: 100,
			align: 'center',
			render: (text) => (
				<Tag color={getResultColor(text)}>
					{getResultLabel(text, intl.locale)}
				</Tag>
			),
		},
		{
			title: intl.formatMessage({ id: 'oantutti.timestamp' }),
			dataIndex: 'timestamp',
			key: 'timestamp',
			width: 180,
		},
	];

	return (
		<div className={styles.oantuttiContainer}>
			<Card title={intl.formatMessage({ id: 'oantutti.title' })} style={{ marginBottom: 24 }}>
				<Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
					<Col xs={24} sm={12} md={6}>
						<Statistic
							title={intl.formatMessage({ id: 'oantutti.totalWins' })}
							value={totalWins}
							valueStyle={{ color: '#52c41a' }}
						/>
					</Col>
					<Col xs={24} sm={12} md={6}>
						<Statistic
							title={intl.formatMessage({ id: 'oantutti.totalDraws' })}
							value={totalDraws}
							valueStyle={{ color: '#faad14' }}
						/>
					</Col>
					<Col xs={24} sm={12} md={6}>
						<Statistic
							title={intl.formatMessage({ id: 'oantutti.totalLosses' })}
							value={totalLosses}
							valueStyle={{ color: '#ff4d4f' }}
						/>
					</Col>
					<Col xs={24} sm={12} md={6}>
						<Statistic
							title={intl.formatMessage({ id: 'oantutti.totalGames' })}
							value={totalWins + totalDraws + totalLosses}
						/>
					</Col>
				</Row>

				<div className={styles.buttonGroup}>
					<Space>
						<Button
							type='primary'
							size='large'
							onClick={() => handlePlayGame('keo')}
							className={styles.choiceButton}
						>
							 {intl.formatMessage({ id: 'oantutti.scissors' })}
						</Button>
						<Button
							type='primary'
							size='large'
							onClick={() => handlePlayGame('bua')}
							className={styles.choiceButton}
						>
							 {intl.formatMessage({ id: 'oantutti.rock' })}
						</Button>
						<Button
							type='primary'
							size='large'
							onClick={() => handlePlayGame('bao')}
							className={styles.choiceButton}
						>
							 {intl.formatMessage({ id: 'oantutti.paper' })}
						</Button>
						<Button danger onClick={handleReset}>
							{intl.formatMessage({ id: 'oantutti.reset' })}
						</Button>
					</Space>
				</div>
			</Card>

			<Card title={intl.formatMessage({ id: 'oantutti.history' })}>
				<Table
					dataSource={gameHistory}
					columns={columns}
					rowKey='id'
					pagination={{ pageSize: 10, total: gameHistory.length }}
				/>
			</Card>
		</div>
	);
};

export default OanTuTti;
