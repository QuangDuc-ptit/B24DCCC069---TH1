import React from 'react';
import { Card, Divider, Space, Badge } from 'antd';

const TodoGuide: React.FC = () => {
	return (
		<div style={{ maxWidth: 800, margin: '0 auto', padding: '20px' }}>
			<Card title="Hướng Dẫn - TodoList">
				<Space direction="vertical" size="large" style={{ width: '100%' }}>
					{/* Mục đích */}
					<div>
						<h3>Mục Đích Của Ứng Dụng</h3>
						<p>
							Tạo một ứng dụng quản lý danh sách công việc (TodoList) với khả năng lưu dữ liệu
							trên trình duyệt bằng localStorage, không cần kết nối internet hay cơ sở dữ liệu.
						</p>
					</div>

					<Divider />

					{/* Tính năng */}
					<div>
						<h3>Các Tính Năng</h3>
						<ul>
							<li>
								<Badge status="success" text="Thêm todo: Nhập nội dung và bấm 'Thêm' hoặc Enter" />
							</li>
							<li>
								<Badge status="success" text="Hoàn thành: Click vào checkbox để đánh dấu hoàn thành" />
							</li>
							<li>
								<Badge status="success" text="Chỉnh sửa: Bấm nút 'Edit' để sửa nội dung todo" />
							</li>
							<li>
								<Badge status="success" text="Xóa: Bấm nút 'Xóa' để loại bỏ todo khỏi danh sách" />
							</li>
							<li>
								<Badge status="success" text="Lưu tự động: Dữ liệu được lưu vào localStorage" />
							</li>
							<li>
								<Badge status="success" text="Thống kê: Xem tổng số, số hoàn thành, số còn lại" />
							</li>
						</ul>
					</div>

					<Divider />

					{/* Cách sử dụng */}
					<div>
						<h3>Cách Sử Dụng</h3>
						<h4>1. Thêm Todo Mới</h4>
						<ul>
							<li>Nhập nội dung vào ô input</li>
							<li>Bấm nút "Thêm" hoặc nhấn phím Enter</li>
							<li>Todo sẽ xuất hiện trong danh sách</li>
						</ul>

						<h4>2. Hoàn Thành Todo</h4>
						<ul>
							<li>Click vào checkbox bên cạnh todo</li>
							<li>Todo sẽ được gạch ngang để biểu thị hoàn thành</li>
							<li>Thống kê sẽ cập nhật tự động</li>
						</ul>

						<h4>3. Chỉnh Sửa Todo</h4>
						<ul>
							<li>Bấm nút icon chỉnh sửa (Edit)</li>
							<li>Input sẽ hiển thị để bạn sửa nội dung</li>
							<li>Bấm "Lưu" hoặc Enter để cập nhật</li>
							<li>Bấm "Hủy" để thoát chế độ sửa</li>
						</ul>

						<h4>4. Xóa Todo</h4>
						<ul>
							<li>Bấm nút icon xóa (Delete - màu đỏ)</li>
							<li>Hộp thoại xác nhận sẽ hiển thị</li>
							<li>Bấm "Xóa" để xác nhận xóa</li>
						</ul>
					</div>

					<Divider />

					{/* Lưu trữ dữ liệu */}
					<div>
						<h3>Lưu Trữ Dữ Liệu</h3>
						<ul>
							<li>
								<strong>Tự động lưu:</strong> Mỗi thay đổi sẽ tự động lưu vào localStorage
							</li>
							<li>
								<strong>Không cần đăng nhập:</strong> Dữ liệu được lưu trên máy của bạn
							</li>
							<li>
								<strong>Lâu dài:</strong> Dữ liệu được giữ lại ngay cả khi đóng browser
							</li>
							<li>
								<strong>Rõ ràng:</strong> Chỉ xóa khi bạn bấm nút xóa
							</li>
						</ul>
					</div>

					<Divider />

					{/* Ví dụ */}
					<div>
						<h3>Ví Dụ Sử Dụng</h3>
						<ol>
							<li>Mở ứng dụng TodoList lần đầu → Danh sách trống</li>
							<li>Nhập "Học React" và bấm Thêm</li>
							<li>Nhập "Làm bài tập" và bấm Thêm</li>
							<li>Click checkbox ở "Học React" → nó được gạch ngang</li>
							<li>Bấm Edit ở "Làm bài tập" → sửa thành "Làm 10 bài tập"</li>
							<li>Tất cả dữ liệu được lưu tự động</li>
							<li>Đóng browser và quay lại → dữ liệu vẫn còn!</li>
						</ol>
					</div>

					<Divider />

					{/* Công nghệ */}
					<div>
						<h3>Công Nghệ Sử Dụng</h3>
						<ul>
							<li>
								<strong>React:</strong> Tạo giao diện người dùng
							</li>
							<li>
								<strong>Ant Design:</strong> UI Components đẹp, chuyên nghiệp
							</li>
							<li>
								<strong>localStorage API:</strong> Lưu dữ liệu trên trình duyệt
							</li>
							<li>
								<strong>TypeScript:</strong> Kiểm tra kiểu dữ liệu an toàn
							</li>
						</ul>
					</div>

					{/* Chúc mừng */}
					<div style={{ backgroundColor: '#f6ffed', padding: '15px', borderRadius: '4px', border: '1px solid #b7eb8f' }}>
						<p>
							Hãy thử tạo todo để trải nghiệm ngay ở tab <strong>"TodoList"</strong>!
						</p>
					</div>
				</Space>
			</Card>
		</div>
	);
};

export default TodoGuide;
