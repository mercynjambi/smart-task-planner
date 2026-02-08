import React, { useMemo } from 'react';
import { View, Text, StyleSheet, FlatList, SafeAreaView, TouchableOpacity } from 'react-native';
import { useTasks } from '../context/TaskContext';
import TaskCard from '../components/TaskCard';
import EmptyState from '../components/EmptyState';
import { COLORS } from '../constants/theme';
import { format, isToday, parseISO } from 'date-fns';
import { Feather } from '@expo/vector-icons';

const HomeScreen = ({ navigation }) => {
  const { tasks, updateTask } = useTasks();

  const todaysTasks = useMemo(() => {
    return tasks.filter(task => isToday(parseISO(task.dueDate)));
  }, [tasks]);

  const toggleStatus = (task) => {
    const newStatus = task.status === 'Completed' ? 'Pending' : 'Completed';
    updateTask(task.id, { status: newStatus });
  };

  const pendingCount = todaysTasks.filter(t => t.status !== 'Completed').length;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Today's Plan</Text>
          <Text style={styles.date}>{format(new Date(), 'EEEE, MMM do')}</Text>
        </View>
        <TouchableOpacity 
          style={styles.addButton}
          onPress={() => navigation.navigate('TaskForm')}
        >
          <Feather name="plus" size={24} color="#FFF" />
        </TouchableOpacity>
      </View>

      <View style={styles.statsCard}>
        <Text style={styles.statsTitle}>Overview</Text>
        <Text style={styles.statsCount}>
          {pendingCount} <Text style={styles.statsLabel}>tasks remaining today</Text>
        </Text>
      </View>

      <View style={styles.listContainer}>
        <Text style={styles.sectionTitle}>Today's Tasks</Text>
        <FlatList
          data={todaysTasks}
          keyExtractor={item => item.id}
          renderItem={({ item }) => (
            <TaskCard 
              task={item} 
              onToggleStatus={toggleStatus}
              onPress={() => navigation.navigate('TaskForm', { taskId: item.id })}
            />
          )}
          ListEmptyComponent={<EmptyState message="You're free for the day!" />}
          contentContainerStyle={{ paddingBottom: 100 }}
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background, marginTop: 60 },
  header: {
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  greeting: { fontSize: 28, fontWeight: 'bold', color: COLORS.text },
  date: { fontSize: 16, color: COLORS.textSecondary, marginTop: 4 },
  addButton: {
    backgroundColor: COLORS.primary,
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 4,
  },
  statsCard: {
    margin: 20,
    marginTop: 0,
    padding: 20,
    backgroundColor: COLORS.primary,
    borderRadius: 16,
  },
  statsTitle: { color: 'rgba(255,255,255,0.8)', fontSize: 14, fontWeight: '600' },
  statsCount: { color: '#FFF', fontSize: 24, fontWeight: 'bold', marginTop: 8 },
  statsLabel: { fontSize: 16, fontWeight: '400' },
  listContainer: { flex: 1, paddingHorizontal: 20 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 16, color: COLORS.text },
});

export default HomeScreen;