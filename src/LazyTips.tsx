import React from 'react';

const LazyTips: React.FC = () => {
  return (
    <aside className="lazy-card">
      <h3>异步 Chunk 已加载</h3>
      <p>
        这个组件通过 <code>import()</code> 动态加载，构建后会生成单独的 chunk 文件。
      </p>
    </aside>
  );
};

export default LazyTips;
