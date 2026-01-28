import React, { useState, useEffect } from 'react';
import { Card, Input, Button, Alert, Row, Col, Statistic, Space } from 'antd';
import styles from './style.less';

const GuessingGame: React.FC = () => {
	const [randomNumber, setRandomNumber] = useState<number>(0);
	const [guess, setGuess] = useState<string>('');
	const [attempts, setAttempts] = useState<number>(0);
	const [message, setMessage] = useState<string>('');
	const [messageType, setMessageType] = useState<'info' | 'success' | 'warning' | 'error'>('info');
	const [gameOver, setGameOver] = useState<boolean>(false);
	const [won, setWon] = useState<boolean>(false);

	// Khởi tạo game
	useEffect(() => {
		startNewGame();
	}, []);

	const startNewGame = () => {
		const newNumber = Math.floor(Math.random() * 100) + 1;
		setRandomNumber(newNumber);
		setGuess('');
		setAttempts(0);
		setMessage('Trò chơi đã bắt đầu! Hãy đoán một số từ 1 đến 100.');
		setMessageType('info');
		setGameOver(false);
		setWon(false);
	};

	const handleGuess = () => {
		// Kiểm tra input hợp lệ
		const guessNum = parseInt(guess, 10);

		if (isNaN(guessNum) || guessNum < 1 || guessNum > 100) {
			setMessage('Vui lòng nhập một số từ 1 đến 100!');
			setMessageType('error');
			return;
		}

		if (attempts >= 10) {
			setMessage(`Bạn đã hết lượt! Số đúng là ${randomNumber}.`);
			setMessageType('error');
			setGameOver(true);
			return;
		}

		const newAttempts = attempts + 1;
		setAttempts(newAttempts);

		// So sánh
		if (guessNum === randomNumber) {
			setMessage(`Chúc mừng! Bạn đã đoán đúng! Số đó là ${randomNumber}. Bạn dùng ${newAttempts} lượt.`);
			setMessageType('success');
			setGameOver(true);
			setWon(true);
		} else if (guessNum < randomNumber) {
			setMessage(`Bạn đoán quá thấp! (Lượt ${newAttempts}/10)`);
			setMessageType('warning');
		} else {
			setMessage(`Bạn đoán quá cao! (Lượt ${newAttempts}/10)`);
			setMessageType('warning');
		}

		// Nếu hết lượt
		if (newAttempts >= 10 && guessNum !== randomNumber) {
			setMessage(`Bạn đã hết lượt! Số đúng là ${randomNumber}.`);
			setMessageType('error');
			setGameOver(true);
		}

		setGuess('');
	};

	const handleKeyPress = (e: React.KeyboardEvent) => {
		if (e.key === 'Enter' && !gameOver) {
			handleGuess();
		}
	};

	return (
		<div className={styles.gameContainer}>
			<Card
				title="Trò Chơi Đoán Số"
				extra={
					<Button type="primary" onClick={startNewGame}>
						Chơi Lại
					</Button>
				}
				style={{ maxWidth: 600, margin: '0 auto' }}
			>
				<Space direction="vertical" style={{ width: '100%' }}>
					{/* Hiển thị thông tin */}
					<Row gutter={16}>
						<Col span={12}>
							<Statistic
								title="Lượt đoán"
								value={attempts}
								suffix="/ 10"
								valueStyle={{ color: attempts > 7 ? '#ff4d4f' : '#1890ff' }}
							/>
						</Col>
						<Col span={12}>
							<Statistic
								title="Trạng thái"
								value={gameOver ? (won ? 'Thắng' : 'Thua') : 'Đang chơi'}
								valueStyle={{ color: won ? '#52c41a' : gameOver ? '#ff4d4f' : '#1890ff' }}
							/>
						</Col>
					</Row>

					{/* Hiển thị thông báo */}
					<Alert message={message} type={messageType} showIcon />

					{/* Input form */}
					{!gameOver ? (
						<div style={{ display: 'flex', gap: '8px' }}>
							<Input
								type="number"
								placeholder="Nhập số từ 1 đến 100"
								value={guess}
								onChange={(e) => setGuess(e.target.value)}
								onKeyPress={handleKeyPress}
								min="1"
								max="100"
								size="large"
								style={{ flex: 1 }}
							/>
							<Button type="primary" onClick={handleGuess} size="large">
								Đoán
							</Button>
						</div>
					) : null}

					{/* Hướng dẫn */}
					<div style={{ marginTop: 20, padding: 10, backgroundColor: '#f5f5f5', borderRadius: 4 }}>
						<h4>Hướng dẫn:</h4>
						<ul style={{ marginBottom: 0 }}>
							<li>Hệ thống sinh ra một số ngẫu nhiên từ 1 đến 100</li>
							<li>Bạn có 10 lượt để đoán đúng số</li>
							<li>Sau mỗi lần đoán, hệ thống sẽ cho biết số bạn đoán cao hay thấp</li>
							<li>Đoán đúng = Thắng, hết lượt mà chưa đúng = Thua</li>
						</ul>
					</div>
				</Space>
			</Card>
		</div>
	);
};

export default GuessingGame;
