import { Input } from 'antd';
import { useDisneyStore } from '../store/useDisneyStore';

export default function SearchHero() {
  const searchCharacters = useDisneyStore((state) => state.searchCharacters);

  return (
    <div style={{ marginBottom: '20px' }}>
      <Input.Search
        placeholder="Введите имя героя (например, Mickey Mouse)"
        allowClear
        enterButton="Найти"
        size="large"
        onSearch={(value) => searchCharacters(value)}
      />
    </div>
  );
}