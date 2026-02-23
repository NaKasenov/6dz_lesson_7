import { useEffect } from 'react';
import { Card, Row, Col, Spin, Empty, Tag } from 'antd';
import { useDisneyStore } from '../store/useDisneyStore';

export default function CharacterList() {
  const { characters, fetchCharacters, loading } = useDisneyStore();

  useEffect(() => {
    fetchCharacters();
  }, [fetchCharacters]);

  if (loading) return <Spin size="large" style={{ display: 'block', margin: '50px auto' }} />;

  if (characters.length === 0) return <Empty description="Герои не найдены" />;

  return (
    <Row gutter={[16, 16]}>
      {characters.map((char) => (
        <Col xs={24} sm={12} md={8} lg={6} key={char._id}>
          <Card
            hoverable
            cover={
              <img 
                alt={char.name} 
                src={char.imageUrl || 'https://via.placeholder.com/200'} 
                style={{ height: 300, objectFit: 'cover' }}
              />
            }
          >
            <Card.Meta 
              title={char.name} 
              description={
                <div>
                  <p>Фильмы:</p>
                  {char.films.length > 0 ? (
                    char.films.slice(0, 3).map(f => <Tag color="blue" key={f}>{f}</Tag>)
                  ) : "Нет данных"}
                </div>
              } 
            />
          </Card>
        </Col>
      ))}
    </Row>
  );
}