import { Layout, Typography } from 'antd';
import CharacterList from './components/CharacterList';
import SearchHero from './components/SearchHero';

const { Header, Content } = Layout;

function App() {
  return (
    <Layout style={{ minHeight: '100vh', background: '#f0f2f5' }}>
      <Header style={{ background: '#001529', textAlign: 'center' }}>
        <Typography.Title style={{ color: 'white', margin: '12px 0' }} level={2}>
          Disney - API
        </Typography.Title>
      </Header>
      <Content style={{ padding: '40px', maxWidth: '1200px', margin: '0 auto' }}>
        <SearchHero />
        <CharacterList />
      </Content>
    </Layout>
  );
}

export default App;