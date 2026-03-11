import React, { Suspense, useState } from 'react';

const LazyTips = React.lazy(() => import(/* webpackChunkName: "lazy-tips" */ './LazyTips'));

// 定义 Props 接口
interface ButtonProps {
  label: string;
  onClick: () => void;
  disabled?: boolean;
}

// 函数组件 - 接收泛型 Props
const CustomButton: React.FC<ButtonProps> = ({ label, onClick, disabled = false }) => {
  return (
    <button 
      onClick={onClick} 
      disabled={disabled}
      style={{ padding: '10px 20px', fontSize: '16px' }}
    >
      {label}
    </button>
  );
};

// 主应用组件 - 展示各种 TSX 语法特性
const App: React.FC = () => {
  const [count, setCount] = useState<number>(0);
  const [message, setMessage] = useState<string>('Hello TSX!');
  const [showLazyTips, setShowLazyTips] = useState<boolean>(false);

  // 事件处理函数
  const handleIncrement = (): void => {
    setCount(prevCount => prevCount + 1);
    setMessage(`计数增加了！当前值: ${count + 1}`);
  };

  const handleDecrement = (): void => {
    setCount(prevCount => prevCount - 1);
    setMessage(`计数减少了！当前值: ${count - 1}`);
  };

  // 条件渲染
  const isPositive: boolean = count > 0;

  // 数组渲染
  const items: string[] = ['TypeScript', 'React', 'JSX', 'Babel', 'Webpack'];

  return (
    <div className="app-container">
      <h1>{message}</h1>
      
      {/* 展示计数器 */}
      <div style={{ margin: '20px 0' }}>
        <h2>计数器: {count}</h2>
        <p style={{ color: isPositive ? 'green' : 'red' }}>
          {isPositive ? '正数' : count < 0 ? '负数' : '零'}
        </p>
      </div>

      {/* 使用自定义组件 */}
      <div style={{ display: 'flex', gap: '10px' }}>
        <CustomButton label="增加" onClick={handleIncrement} />
        <CustomButton label="减少" onClick={handleDecrement} />
        <CustomButton 
          label="重置" 
          onClick={() => setCount(0)} 
          disabled={count === 0}
        />
      </div>

      {/* 列表渲染 */}
      <div style={{ marginTop: '30px' }}>
        <h3>技术栈:</h3>
        <ul>
          {items.map((item, index) => (
            <li key={index}>
              {item} {index === 0 && <span style={{ color: 'blue' }}>⭐</span>}
            </li>
          ))}
        </ul>
      </div>

      {/* 条件渲染 - 短路求值 */}
      {count > 10 && (
        <div style={{ padding: '10px', backgroundColor: 'yellow' }}>
          哇！计数已经超过 10 了！
        </div>
      )}

      {/* Fragment 用法 */}
      <>
        <hr />
        <CustomButton label="加载异步组件" onClick={() => setShowLazyTips(true)} disabled={showLazyTips} />
        {showLazyTips && (
          <Suspense fallback={<p>异步模块加载中...</p>}>
            <LazyTips />
          </Suspense>
        )}
        <footer style={{ fontSize: '14px', color: 'gray' }}>
          这是一个 TSX 转换演示项目
        </footer>
      </>
    </div>
  );
};

export default App;
