import React from 'react';
import { Card, Divider, Space, Badge } from 'antd';

const GameInstructions: React.FC = () => {
	return (
		<div style={{ maxWidth: 800, margin: '0 auto', padding: '20px' }}>
			<Card title="Hướng Dẫn Chi Tiết - Trò Chơi Đoán Số">
				<Space direction="vertical" size="large" style={{ width: '100%' }}>
					{/* Mục đích chơi */}
					<div>
						<h3>Mục Đích Của Trò Chơi</h3>
						<p>
							Bạn cần đoán được một số ngẫu nhiên từ 1 đến 100 mà hệ thống sinh ra trong vòng 10 lượt
							dự đoán.
						</p>
					</div>

					<Divider />

					{/* Luật chơi */}
					<div>
						<h3>Luật Chơi</h3>
						<ul>
							<li>
								<Badge status="processing" text="Bắt Đầu: Hệ thống tự động sinh ra một số ngẫu nhiên từ 1-100" />
							</li>
							<li>
								<Badge status="processing" text="Nhập Dự Đoán: Bạn nhập số mà bạn nghĩ là đúng" />
							</li>
							<li>
								<Badge status="processing" text="Nhận Phản Hồi: Hệ thống sẽ thông báo cao hay thấp" />
							</li>
							<li>
								<Badge status="processing" text="Lặp Lại: Bạn có tối đa 10 lượt để đoán đúng" />
							</li>
							<li>
								<Badge status="success" text="Thắng: Đoán đúng số được sinh ra" />
							</li>
							<li>
								<Badge status="error" text="Thua: Hết 10 lượt mà không đoán đúng" />
							</li>
						</ul>
					</div>

					<Divider />

					{/* Phản hồi của hệ thống */}
					<div>
						<h3>Các Phản Hồi Từ Hệ Thống</h3>
						<ul>
							<li>
								<strong>"Bạn đoán quá thấp!"</strong> - Số bạn đoán nhỏ hơn số đúng
							</li>
							<li>
								<strong>"Bạn đoán quá cao!"</strong> - Số bạn đoán lớn hơn số đúng
							</li>
							<li>
								<strong>"Chúc mừng! Bạn đã đoán đúng!"</strong> - Bạn đã đoán đúng số
							</li>
							<li>
								<strong>"Bạn đã hết lượt!"</strong> - Hết 10 lượt mà chưa đoán đúng
							</li>
						</ul>
					</div>

					<Divider />

					{/* Mẹo chơi */}
					<div>
						<h3>Mẹo Chơi</h3>
						<ul>
							<li>Bắt đầu bằng cách đoán số 50 để chia đôi phạm vi</li>
							<li>Dựa vào phản hồi để điều chỉnh dự đoán tiếp theo</li>
							<li>Giữ lại các số đã đoán để không lặp lại</li>
							<li>Khi số lượt gần hết, hãy chọn những con số có khả năng nhất</li>
						</ul>
					</div>

					<Divider />

					{/* Ví dụ */}
					<div>
						<h3>Ví Dụ Một Ván Chơi</h3>
						<ol>
							<li>Hệ thống sinh ra số: 42 (nhưng bạn không biết)</li>
							<li>Lượt 1: Bạn đoán 50 → "Quá cao!"</li>
							<li>Lượt 2: Bạn đoán 25 → "Quá thấp!"</li>
							<li>Lượt 3: Bạn đoán 38 → "Quá thấp!"</li>
							<li>Lượt 4: Bạn đoán 45 → "Quá cao!"</li>
							<li>Lượt 5: Bạn đoán 42 → "Chúc mừng! Đúng rồi!"</li>
						</ol>
					</div>

					{/* Chúc mừng */}
					<div style={{ backgroundColor: '#e6f7ff', padding: '15px', borderRadius: '4px' }}>
						<p>
							Hãy thử chơi ngay ở tab <strong>"Trò chơi đoán số"</strong> để kiểm tra kiến thức của bạn!
						</p>
					</div>
				</Space>
			</Card>
		</div>
	);
};

export default GameInstructions;
