import React, { useState, useEffect } from 'react';
import { Card, Input, Button, List, Checkbox, Space, Empty, Modal, message, Row, Col } from 'antd';
import styles from './style.less';

interface Todo {
	id: string;
	title: string;
	completed: boolean;
	createdAt: string;
}

const TodoListApp: React.FC = () => {
	const [todos, setTodos] = useState<Todo[]>([]);
	const [inputValue, setInputValue] = useState<string>('');
	const [editingId, setEditingId] = useState<string | null>(null);
	const [editingValue, setEditingValue] = useState<string>('');

	const STORAGE_KEY = 'bai2_todolist';

	// Load từ localStorage khi component mount
	useEffect(() => {
		loadTodos();
	}, []);

	// Lưu vào localStorage mỗi khi todos thay đổi
	useEffect(() => {
		saveTodos(todos);
	}, [todos]);

	const loadTodos = () => {
		try {
			const saved = localStorage.getItem(STORAGE_KEY);
			if (saved) {
				setTodos(JSON.parse(saved));
			}
		} catch (error) {
			console.error('Error loading todos:', error);
		}
	};

	const saveTodos = (data: Todo[]) => {
		try {
			localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
		} catch (error) {
			console.error('Error saving todos:', error);
		}
	};

	// Thêm todo mới
	const handleAddTodo = () => {
		if (!inputValue.trim()) {
			message.warning('Vui lòng nhập nội dung todo!');
			return;
		}

		const newTodo: Todo = {
			id: Date.now().toString(),
			title: inputValue.trim(),
			completed: false,
			createdAt: new Date().toLocaleString('vi-VN'),
		};

		setTodos([...todos, newTodo]);
		setInputValue('');
		message.success('Thêm todo thành công!');
	};

	// Xóa todo
	const handleDeleteTodo = (id: string) => {
		Modal.confirm({
			title: 'Xóa todo',
			content: 'Bạn có chắc chắn muốn xóa todo này?',
			okText: 'Xóa',
			cancelText: 'Hủy',
			okButtonProps: { danger: true },
			onOk() {
				setTodos(todos.filter((todo) => todo.id !== id));
				message.success('Xóa todo thành công!');
			},
		});
	};

	// Bắt đầu chỉnh sửa
	const handleStartEdit = (id: string, title: string) => {
		setEditingId(id);
		setEditingValue(title);
	};

	// Lưu chỉnh sửa
	const handleSaveEdit = (id: string) => {
		if (!editingValue.trim()) {
			message.warning('Vui lòng nhập nội dung todo!');
			return;
		}

		setTodos(
			todos.map((todo) =>
				todo.id === id ? { ...todo, title: editingValue.trim() } : todo
			)
		);
		setEditingId(null);
		message.success('Cập nhật todo thành công!');
	};

	// Toggle completed
	const handleToggleComplete = (id: string) => {
		setTodos(
			todos.map((todo) =>
				todo.id === id ? { ...todo, completed: !todo.completed } : todo
			)
		);
	};

	// Thống kê
	const completedCount = todos.filter((t) => t.completed).length;
	const totalCount = todos.length;

	return (
		<div className={styles.todoContainer}>
			<Card
				title="Danh Sách Todo"
				extra={
					<span style={{ fontSize: '12px', color: '#999' }}>
						{completedCount}/{totalCount} hoàn thành
					</span>
				}
				style={{ maxWidth: 700, margin: '0 auto' }}
			>
				<Space direction="vertical" style={{ width: '100%' }}>
					{/* Input thêm todo */}
					<div style={{ display: 'flex', gap: '8px' }}>
						<Input
							placeholder="Nhập nội dung todo..."
							value={inputValue}
							onChange={(e) => setInputValue(e.target.value)}
							onPressEnter={handleAddTodo}
							size="large"
							style={{ flex: 1 }}
						/>
						<Button
							type="primary"
							onClick={handleAddTodo}
							size="large"
						>
							Thêm
						</Button>
					</div>

					{/* Hiển thị stats */}
					<Row gutter={16}>
						<Col span={8}>
							<div style={{ textAlign: 'center', padding: '10px', backgroundColor: '#f0f0f0', borderRadius: '4px' }}>
								<div style={{ fontSize: '20px', fontWeight: 'bold', color: '#1890ff' }}>
									{totalCount}
								</div>
								<div style={{ fontSize: '12px', color: '#666' }}>Tổng công việc</div>
							</div>
						</Col>
						<Col span={8}>
							<div style={{ textAlign: 'center', padding: '10px', backgroundColor: '#f6f6f6', borderRadius: '4px' }}>
								<div style={{ fontSize: '20px', fontWeight: 'bold', color: '#52c41a' }}>
									{completedCount}
								</div>
								<div style={{ fontSize: '12px', color: '#666' }}>Hoàn thành</div>
							</div>
						</Col>
						<Col span={8}>
							<div style={{ textAlign: 'center', padding: '10px', backgroundColor: '#fafafa', borderRadius: '4px' }}>
								<div style={{ fontSize: '20px', fontWeight: 'bold', color: '#ff7a45' }}>
									{totalCount - completedCount}
								</div>
								<div style={{ fontSize: '12px', color: '#666' }}>Còn lại</div>
							</div>
						</Col>
					</Row>

					{/* Danh sách todo */}
					{todos.length === 0 ? (
						<Empty description="Chưa có todo nào. Hãy thêm todo mới!" />
					) : (
						<List
							dataSource={todos}
							renderItem={(todo) => (
								<List.Item
									style={{
										padding: '12px 0',
										borderBottom: '1px solid #f0f0f0',
									}}
								>
									<div style={{ display: 'flex', alignItems: 'center', width: '100%', gap: '10px' }}>
										{/* Checkbox */}
										<Checkbox
											checked={todo.completed}
											onChange={() => handleToggleComplete(todo.id)}
										/>

										{/* Edit mode */}
										{editingId === todo.id ? (
											<Input
												value={editingValue}
												onChange={(e) => setEditingValue(e.target.value)}
												onPressEnter={() => handleSaveEdit(todo.id)}
												autoFocus
												style={{ flex: 1 }}
											/>
										) : (
											<div
												style={{
													flex: 1,
													textDecoration: todo.completed ? 'line-through' : 'none',
													color: todo.completed ? '#999' : '#000',
												}}
											>
												<div>{todo.title}</div>
												<div style={{ fontSize: '12px', color: '#999' }}>
													{todo.createdAt}
												</div>
											</div>
										)}

										{/* Action buttons */}
										<Space>
											{editingId === todo.id ? (
												<>
													<Button
														type="primary"
														size="small"
														onClick={() => handleSaveEdit(todo.id)}
													>
														Lưu
													</Button>
													<Button
														size="small"
														onClick={() => setEditingId(null)}
													>
														Hủy
													</Button>
												</>
											) : (
												<>
													<Button
														type="text"
														size="small"
														onClick={() => handleStartEdit(todo.id, todo.title)}
													>
														Sửa
													</Button>
													<Button
														type="text"
														danger
														size="small"
														onClick={() => handleDeleteTodo(todo.id)}
													>
														Xóa
													</Button>
												</>
											)}
										</Space>
									</div>
								</List.Item>
							)}
						/>
					)}

					{/* Hướng dẫn */}
					<div style={{ marginTop: 20, padding: 10, backgroundColor: '#e6f7ff', borderRadius: 4 }}>
						<small>
							<strong>Mẹo:</strong> Tất cả dữ liệu được lưu tự động vào localStorage. Đóng browser và quay lại,
							dữ liệu vẫn còn đó!
						</small>
					</div>
				</Space>
			</Card>
		</div>
	);
};

export default TodoListApp;
