import React, { useState, useEffect } from 'react';
import { Card, Input, Button, Alert, Typography, Space, message } from 'antd';

const { Title, Text } = Typography;

const GuessNumber: React.FC = () => {
  //STATE CỦA GAME
  // Số ngẫu nhiên cần đoán
  const [targetNumber, setTargetNumber] = useState<number>(0);
  // Số người dùng nhập vào
  const [userGuess, setUserGuess] = useState<string>('');
  // Số lượt đã chơi
  const [attempts, setAttempts] = useState<number>(0);
  // Thông báo phản hồi cho người chơi
  const [feedback, setFeedback] = useState<{ type: 'success' | 'info' | 'warning' | 'error', msg: string } | null>(null);
  // Trạng thái kết thúc game
  const [isGameOver, setIsGameOver] = useState<boolean>(false);

  // Sinh số ngẫu nhiên khi component được mount lần đầu
  useEffect(() => {
    startNewGame();
  }, []);

  // Hàm bắt đầu game mới
  const startNewGame = () => {
    const randomNum = Math.floor(Math.random() * 100) + 1;
    setTargetNumber(randomNum);
    setAttempts(0);
    setUserGuess('');
    setFeedback(null);
    setIsGameOver(false);
    console.log("Cheating (Dev only): ", randomNum);
  };

  //HÀM XỬ LÝ ĐOÁN SỐ
  const handleGuess = () => {
    const guessNum = parseInt(userGuess);

    // 1. Kiểm tra đầu vào hợp lệ
    if (isNaN(guessNum) || guessNum < 1 || guessNum > 100) {
      message.error('Vui lòng nhập một số hợp lệ từ 1 đến 100!');
      return;
    }

    // Tăng số lượt đoán lên 1
    const currentAttempts = attempts + 1;
    setAttempts(currentAttempts);

    // 2. Logic so sánh
    if (guessNum === targetNumber) {
      // Trường hợp đoán đúng
      setFeedback({ type: 'success', msg: 'Chúc mừng! Bạn đã đoán đúng!' });
      setIsGameOver(true);
    } else if (currentAttempts >= 10) {
      // Trường hợp hết lượt (10 lần)
      setFeedback({ type: 'error', msg: `Bạn đã hết lượt! Số đúng là ${targetNumber}.` });
      setIsGameOver(true);
    } else if (guessNum < targetNumber) {
      // Đoán thấp hơn
      setFeedback({ type: 'warning', msg: 'Bạn đoán quá thấp!' });
    } else {
      // Đoán cao hơn
      setFeedback({ type: 'warning', msg: 'Bạn đoán quá cao!' });
    }
    
    // Xóa ô nhập liệu để nhập lần sau cho tiện
    setUserGuess('');
  };

  return (
    <div style={{ padding: '50px', display: 'flex', justifyContent: 'center' }}>
      <Card title="Trò Chơi Đoán Số" style={{ width: 400, textAlign: 'center' }}>
        <Space direction="vertical" style={{ width: '100%' }}>
          
          <Title level={4}>Đoán số từ 1 đến 100</Title>
          <Text>Số lượt đã đoán: {attempts}/10</Text>

          {/* Ô nhập liệu */}
          <Input 
            type="number"
            value={userGuess}
            onChange={(e) => setUserGuess(e.target.value)}
            disabled={isGameOver}
            placeholder="Nhập số dự đoán..."
            onPressEnter={handleGuess}
          />

          {/* Nút hành động */}
          {!isGameOver ? (
            <Button type="primary" onClick={handleGuess} block>
              Đoán ngay
            </Button>
          ) : (
            <Button type="primary" danger onClick={startNewGame} block>
              Chơi lại
            </Button>
          )}

          {/* Khu vực hiển thị thông báo kết quả */}
          {feedback && (
            <Alert 
              message={feedback.msg} 
              type={feedback.type} 
              showIcon 
              style={{ marginTop: 20 }}
            />
          )}
        </Space>
      </Card>
    </div>
  );
};

export default GuessNumber;