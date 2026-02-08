import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { useTasks } from '../context/TaskContext';
import { COLORS } from '../constants/theme';
import { Feather } from '@expo/vector-icons';

const SettingsScreen = () => {
  const { clearCompletedTasks } = useTasks();

  const handleClear = () => {
    Alert.alert(
      "Clear Completed",
      "Are you sure you want to remove all completed tasks?",
      [
        { text: "Cancel", style: "cancel" },
        { text: "Clear", style: "destructive", onPress: clearCompletedTasks }
      ]
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.section}>
        <Text style={styles.sectionHeader}>Data Management</Text>
        <TouchableOpacity style={styles.row} onPress={handleClear}>
          <View style={styles.rowLeft}>
            <Feather name="trash" size={20} color={COLORS.danger} />
            <Text style={[styles.rowLabel, { color: COLORS.danger }]}>Clear Completed Tasks</Text>
          </View>
          <Feather name="chevron-right" size={20} color={COLORS.textSecondary} />
        </TouchableOpacity>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionHeader}>About</Text>
        <View style={styles.row}>
          <Text style={styles.rowLabel}>Version</Text>
          <Text style={styles.rowValue}>1.0.0</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.rowLabel}>Developer</Text>
          <Text style={styles.rowValue}>MERCY NJAMBI KARITU</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background, padding: 20 , marginTop: 50},
  section: { marginBottom: 30 },
  sectionHeader: { 
    fontSize: 14, 
    fontWeight: 'bold', 
    color: COLORS.textSecondary, 
    marginBottom: 10, 
    textTransform: 'uppercase' 
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: COLORS.card,
    padding: 16,
    borderRadius: 12,
    marginBottom: 10,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    elevation: 2,
  },
  rowLeft: { flexDirection: 'row', alignItems: 'center' },
  rowLabel: { fontSize: 16, color: COLORS.text, marginLeft: 10 },
  rowValue: { fontSize: 16, color: COLORS.textSecondary },
});

export default SettingsScreen;