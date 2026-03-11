import React from 'react';
import type { ComponentType } from 'react';

// 定义类型
interface CounterProps {
  title?: string;
  user?: {
    profile?: {
      name?: string;
    };
  };
}

interface CounterState {
  count: number;
  updated?: boolean;
}

// ES6+ 特性示例
class Counter extends React.Component<CounterProps, CounterState> {
  constructor(props: CounterProps) {
    super(props);
    this.state = { count: 0 };
  }

  // 箭头函数作为类属性
  handleClick = () => {
    this.setState(prevState => ({ count: prevState.count + 1 }));
  }

  // async/await
  async fetchData() {
    const response = await fetch('/api/data');
    const data = await response.json();
    return data;
  }

  render() {
    const { count } = this.state;
    
    // 解构赋值
    const { title = 'Default Title' } = this.props;
    
    // 模板字符串
    const message = `当前计数: ${count}`;
    
    // 展开运算符
    const newState = { ...this.state, updated: true };
    
    // 可选链
    const value = this.props.user?.profile?.name;
    
    // 空值合并
    const displayName = value ?? 'Anonymous';

    return (
      <div>
        <h1>{title}</h1>
        <p>{message}</p>
        <p>扩展对象 updated: {String(newState.updated)}</p>
        <button onClick={this.handleClick}>点击</button>
        <p>用户: {displayName}</p>
      </div>
    );
  }
}

// 高阶函数
export const withLogger = <P extends object>(Component: ComponentType<P>) => {
  return (props: P) => {
    console.log('Rendering with props:', props);
    return <Component {...props} />;
  };
};

// Promise
export const loadUser = () => {
  return new Promise((resolve, _reject) => {
    setTimeout(() => resolve({ name: 'User' }), 1000);
  });
};

export default Counter;
