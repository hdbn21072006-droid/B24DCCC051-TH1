import React, { useState, useEffect } from 'react';
import { Card, Input, Button, List, Popconfirm, message, Modal } from 'antd'; // Bỏ import Space
import { DeleteOutlined, EditOutlined, PlusOutlined } from '@ant-design/icons';

// Định nghĩa kiểu dữ liệu cho một công việc 
interface TodoItem {
  id: number;
  content: string;
}

const TodoList: React.FC = () => {
  //STATE
  const [todos, setTodos] = useState<TodoItem[]>([]);
  const [inputValue, setInputValue] = useState<string>('');
  
  // State cho việc chỉnh sửa (Edit)
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<TodoItem | null>(null);

  //Xử lý LocalStorage
  
  useEffect(() => {
    const savedTodos = localStorage.getItem('todoList');
    if (savedTodos) {
      try {
        setTodos(JSON.parse(savedTodos));
      } catch (e) {
        setTodos([]);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('todoList', JSON.stringify(todos));
  }, [todos]);

  //CÁC HÀM XỬ LÝ

  const handleAddTodo = () => {
    if (!inputValue.trim()) {
      message.warning('Vui lòng nhập nội dung công việc!');
      return;
    }

    const newTodo: TodoItem = {
      id: Date.now(),
      content: inputValue
    };

    setTodos([...todos, newTodo]);
    setInputValue('');
    message.success('Đã thêm công việc mới');
  };

  const handleDelete = (id: number) => {
    const newTodos = todos.filter(item => item.id !== id);
    setTodos(newTodos);
    message.success('Đã xóa công việc');
  };

  const openEditModal = (item: TodoItem) => {
    setEditingItem(item);
    setIsModalOpen(true);
  };

  const handleUpdateTodo = () => {
    if (editingItem && editingItem.content.trim()) {
      const updatedTodos = todos.map(todo => 
        todo.id === editingItem.id ? { ...todo, content: editingItem.content } : todo
      );
      setTodos(updatedTodos);
      setIsModalOpen(false);
      setEditingItem(null);
      message.success('Đã cập nhật công việc');
    }
  };

  return (
    <div style={{ padding: '50px', maxWidth: 600, margin: '0 auto' }}>
      <Card title="Quản lý công việc (ToDo List)">
        
        {}
        <div style={{ display: 'flex', marginBottom: 20 }}>
          <Input 
            placeholder="Nhập công việc cần làm..." 
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onPressEnter={handleAddTodo}
            style={{ marginRight: 8 }}
          />
          <Button type="primary" icon={<PlusOutlined />} onClick={handleAddTodo}>
            Thêm
          </Button>
        </div>

        {/* Danh sách hiển thị */}
        <List
          bordered
          dataSource={todos}
          renderItem={(item) => (
            <List.Item
              actions={[
                <Button 
                  key="edit"
                  type="text" 
                  icon={<EditOutlined />} 
                  onClick={() => openEditModal(item)} 
                />,
                <Popconfirm
                  key="delete"
                  title="Xóa công việc này?"
                  onConfirm={() => handleDelete(item.id)}
                  okText="Xóa"
                  cancelText="Hủy"
                >
                  <Button type="text" danger icon={<DeleteOutlined />} />
                </Popconfirm>
              ]}
            >
              {item.content}
            </List.Item>
          )}
        />
      </Card>

      {/* Modal chỉnh sửa */}
      <Modal 
        title="Chỉnh sửa công việc" 
        visible={isModalOpen}
        onOk={handleUpdateTodo} 
        onCancel={() => setIsModalOpen(false)}
      >
        <Input 
          value={editingItem?.content || ''} 
          onChange={(e) => setEditingItem(prev => prev ? { ...prev, content: e.target.value } : null)}
        />
      </Modal>
    </div>
  );
};

export default TodoList;