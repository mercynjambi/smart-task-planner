import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, ScrollView } from 'react-native';
import { useTasks } from '../context/TaskContext';
import TaskCard from '../components/TaskCard';
import EmptyState from '../components/EmptyState';
import { COLORS, CATEGORIES } from '../constants/theme';

const AllTasksScreen = ({ navigation }) => {
  const { tasks, updateTask } = useTasks();
  const [filter, setFilter] = useState('All');

  const filteredTasks = tasks.filter(task => {
    if (filter === 'All') return true;
    return task.category === filter;
  });

  const toggleStatus = (task) => {
    const newStatus = task.status === 'Completed' ? 'Pending' : 'Completed';
    updateTask(task.id, { status: newStatus });
  };

  const FilterChip = ({ label, active }) => (
    <TouchableOpacity 
      style={[styles.chip, active && styles.activeChip]} 
      onPress={() => setFilter(label)}
    >
      <Text style={[styles.chipText, active && styles.activeChipText]}>{label}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.filterContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <FilterChip label="All" active={filter === 'All'} />
          {Object.values(CATEGORIES).map(cat => (
            <FilterChip key={cat.label} label={cat.label} active={filter === cat.label} />
          ))}
        </ScrollView>
      </View>

      <FlatList
        data={filteredTasks}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <TaskCard 
            task={item} 
            onToggleStatus={toggleStatus}
            onPress={() => navigation.navigate('TaskForm', { taskId: item.id })}
          />
        )}
        contentContainerStyle={styles.list}
        ListEmptyComponent={<EmptyState />}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background, marginTop: 70 },
  filterContainer: { paddingVertical: 12, paddingHorizontal: 20, backgroundColor: COLORS.background },
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: COLORS.card,
    marginRight: 8,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  activeChip: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  chipText: { color: COLORS.textSecondary, fontWeight: '600' },
  activeChipText: { color: '#FFF' },
  list: { padding: 20, paddingBottom: 100 },
});

export default AllTasksScreen;