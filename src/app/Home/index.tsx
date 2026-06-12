import { View, Image, FlatList, Text, StyleSheet } from 'react-native';
import { useState } from 'react';

import { Button } from "@/components/Button";
import { Input } from '@/components/Input';
import { Filter } from '@/components/Filter';
import { ItemList } from '@/components/ItemList';

import { FilterStatus } from '@/types/FilterStatus';
import { styles } from './styles';

type Item = {
  id: string;
  name: string;
  status: FilterStatus;
};

export function Home() {
  const [text, setText] = useState('');
  const [filter, setFilter] = useState<FilterStatus>(FilterStatus.PENDING);
  const [items, setItems] = useState<Item[]>([]);

  function handleAdd() {
    if (!text.trim()) return;
    setItems(prev => [...prev, {
      id: Date.now().toString(),
      name: text.trim(),
      status: FilterStatus.PENDING,
    }]);
    setText('');
  }

  function handleToggle(id: string) {
    setItems(prev => prev.map(item =>
      item.id === id
        ? { ...item, status: item.status === FilterStatus.DONE ? FilterStatus.PENDING : FilterStatus.DONE }
        : item
    ));
  }

  function handleDelete(id: string) {
    setItems(prev => prev.filter(item => item.id !== id));
  }

  function handleClear() {
    setItems(prev => prev.filter(item => item.status !== filter));
  }

  const filtered = items.filter(item => item.status === filter);

  return (
    <View style={styles.container}>
      <Image
        source={require("@/assets/logo.png")}
        style={styles.logo}
      />

      <View style={styles.form}>
        <Input
          placeholder='O que você precisa'
          value={text}
          onChangeText={setText}
        />
        <Button title="Adicionar" onPress={handleAdd} />
      </View>

      <View style={styles.content}>
        <View style={localStyles.filterRow}>
          <Filter status={FilterStatus.PENDING} isActive={filter === FilterStatus.PENDING} onPress={() => setFilter(FilterStatus.PENDING)} />
          <Filter status={FilterStatus.DONE} isActive={filter === FilterStatus.DONE} onPress={() => setFilter(FilterStatus.DONE)} />
          <Text onPress={handleClear} style={localStyles.clear}>Limpar</Text>
        </View>

        <FlatList
          data={filtered}
          keyExtractor={item => item.id}
          renderItem={({ item }) => (
            <ItemList
              name={item.name}
              status={item.status}
              onToggle={() => handleToggle(item.id)}
              onDelete={() => handleDelete(item.id)}
            />
          )}
        />
      </View>
    </View>
  );
}

const localStyles = StyleSheet.create({
  filterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    marginBottom: 8,
  },
  clear: {
    marginLeft: 'auto',
    color: '#666',
    fontSize: 14,
  },
});