import { useState } from 'react'
import confetti from 'canvas-confetti' // 폭죽 효과 라이브러리
import './App.css'

function App() {
  const [position, setPosition] = useState({ top: null, left: null });
  const [isSuccess, setIsSuccess] = useState(false);
  const [count, setCount] = useState(0);

  // 버튼이 도망가는 함수
  const moveButton = (e) => {
    // 1. 모바일 진동 추가 (0.05초 짧게 징!)
    if ('vibrate' in navigator) {
      navigator.vibrate(50); 
    }

    setCount(prev => prev + 1);
    const randomTop = Math.floor(Math.random() * 70) + 15;
    const randomLeft = Math.floor(Math.random() * 70) + 15;
    setPosition({ top: `${randomTop}%`, left: `${randomLeft}%` });
  };

  // Yes 버튼 클릭 시 실행
  const handleYes = () => {
    setIsSuccess(true);
    
    // 풍선 터지는 듯한 폭죽 효과 발생
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#ff0000', '#00ff00', '#0000ff', '#ffff00', '#ff00ff']
    });
  };

  const getButtonScale = () => {
    if (count < 2) return 1;
    const newScale = 1 - (count - 2) * 0.03;
    return Math.max(newScale, 0.1); 
  };

  return (
    <div className="container">
      {/* Yes를 누르면 타이틀이 커지면서 강조됨 */}
      <h1 className={`title ${isSuccess ? 'success-title' : ''}`}>
        {isSuccess ? "고민해볼게" : "나랑 꽃구경 갈래?"}
      </h1>

      {!isSuccess && (
        <div className="button-group">
          <button className="btn yes-btn" onClick={handleYes}>
            너무 좋지!
          </button>

          <button
            className="btn no-btn"
            style={{ 
              position: count === 0 ? 'static' : 'absolute',
              top: position.top, 
              left: position.left,
              transform: count === 0 ? 'none' : `translate(-50%, -50%) scale(${getButtonScale()})`,
              transition: 'all 0.1s ease-out',
              touchAction: 'none'
            }}
            onMouseEnter={moveButton}
            onTouchStart={moveButton}
            onClick={moveButton}
          >
            싫어
          </button>
        </div>
      )}
    </div>
  )
}

export default App