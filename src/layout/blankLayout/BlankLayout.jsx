import { Layout } from 'antd';

const BlankLayout = ({ children }) => {
  return (
    <Layout style={{ minHeight: '100vh' }}>
      {children} 
    </Layout>
  );
};

export default BlankLayout;
