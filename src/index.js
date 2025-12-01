import React from 'react';
import ReactDOM from 'react-dom';

const products = [
  {
    id: 1,
    name: '夏日清新连衣裙',
    desc: '轻薄透气 / 清新百搭',
    price: 199,
    img: 'https://img1.baidu.com/it/u=2081323478,258416009&fm=253&fmt=auto?w=800&h=1067'
  },
  {
    id: 2,
    name: '城市通勤手提包',
    desc: '大容量 / 通勤必备',
    price: 299,
    img: 'https://img2.baidu.com/it/u=1494163501,3385442683&fm=253&app=138&f=JPEG?w=800&h=500'
  },
  {
    id: 3,
    name: '简约百搭运动鞋',
    desc: '舒适减震 / 日常出行',
    price: 399,
    img: 'https://img2.baidu.com/it/u=1494163501,3385442683&fm=253&app=138&f=JPEG?w=800&h=500'
  }
];

// 整体容器：移动端全宽 + 浅色背景
const appStyle = {
  maxWidth: '480px',              // 给个上限，模拟常见手机宽度
  margin: '0 auto',
  padding: '12px 12px 24px',
  fontFamily:
    'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
  backgroundColor: '#f5f5f5',
  minHeight: '100vh',
  boxSizing: 'border-box'
};

const headerStyle = {
  fontSize: '18px',
  fontWeight: 'bold',
  marginBottom: '12px'
};

const listStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '12px'
};

// 卡片：单列铺满屏幕
const cardStyle = {
  backgroundColor: '#fff',
  borderRadius: '10px',
  padding: '10px',
  boxSizing: 'border-box',
  boxShadow: '0 1px 4px rgba(0,0,0,0.06)'
};

const imgStyle = {
  width: '100%',
  borderRadius: '8px',
  objectFit: 'cover'
};

const titleStyle = {
  fontSize: '15px',
  fontWeight: 600,
  marginTop: '8px'
};

const descStyle = {
  fontSize: '12px',
  color: '#666',
  marginTop: '4px'
};

const priceRowStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginTop: '8px'
};

const priceStyle = {
  fontSize: '16px',
  color: '#ff4d4f',
  fontWeight: 600
};

const buttonStyle = {
  padding: '8px 0',
  borderRadius: '20px',
  border: 'none',
  backgroundColor: '#1677ff',
  color: '#fff',
  fontSize: '14px',
  fontWeight: 500,
  width: '40%',
  textAlign: 'center',
  cursor: 'pointer'
};

function App() {
  return (
    <div style={appStyle}>
      <div style={headerStyle}>精选商品</div>
      <div style={listStyle}>
        {products.map((p) => (
          <div key={p.id} style={cardStyle}>
            <img src={p.img} alt={p.name} style={imgStyle} />
            <div style={titleStyle}>{p.name}</div>
            <div style={descStyle}>{p.desc}</div>
            <div style={priceRowStyle}>
              <span style={priceStyle}>￥{p.price}</span>
              <button style={buttonStyle}>立即购买</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

ReactDOM.render(<App />, document.getElementById('root'));
