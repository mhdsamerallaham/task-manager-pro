import React, { useState, useEffect, useCallback } from 'react';
import { View, StyleSheet, FlatList, RefreshControl, TouchableOpacity, Alert } from 'react-native';
import { Text, FAB, Chip, Searchbar, useTheme, Badge, Card, IconButton } from 'react-native-paper';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';
import { Task } from '../types';
import { getAllTasks, deleteTask, updateTask } from '../services/database';
import Animated, { FadeInRight, FadeOutLeft, Layout } from 'react-native-reanimated';
import { Swipeable } from 'react-native-gesture-handler';
import * as Haptics from 'expo-haptics';

type HomeScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList>;
};

type FilterType = 'all' | 'completed' | 'pending';

export default function HomeScreen({ navigation }: HomeScreenProps) {
  const theme = useTheme();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [filteredTasks, setFilteredTasks] = useState<Task[]>([]);
  const [filter, setFilter] = useState<FilterType>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [refreshing, setRefreshing] = useState(false);

  const loadTasks = useCallback(async () => {
    try {
      const allTasks = await getAllTasks();
      setTasks(allTasks);
      applyFilter(allTasks, filter, searchQuery);
    } catch (error) {
      console.error('Error loading tasks:', error);
    }
  }, [filter, searchQuery]);

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', loadTasks);
    return unsubscribe;
  }, [navigation, loadTasks]);

  useEffect(() => {
    applyFilter(tasks, filter, searchQuery);
  }, [filter, searchQuery, tasks]);

  const applyFilter = (taskList: Task[], filterType: FilterType, query: string) => {
    let filtered = taskList;

    if (filterType !== 'all') {
      filtered = filtered.filter((task) => task.status === filterType);
    }

    if (query) {
      filtered = filtered.filter(
        (task) =>
          task.title.toLowerCase().includes(query.toLowerCase()) ||
          task.description.toLowerCase().includes(query.toLowerCase())
      );
    }

    setFilteredTasks(filtered);
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadTasks();
    setRefreshing(false);
  };

  const handleDeleteTask = async (taskId: string) => {
    try {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
      Alert.alert('Delete Task', 'Are you sure you want to delete this task?', [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            await deleteTask(taskId);
            await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
            loadTasks();
          },
        },
      ]);
    } catch (error) {
      console.error('Error deleting task:', error);
    }
  };

  const handleToggleComplete = async (task: Task) => {
    try {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      const newStatus = task.status === 'completed' ? 'pending' : 'completed';
      await updateTask(task.id, { status: newStatus });
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      loadTasks();
    } catch (error) {
      console.error('Error toggling task:', error);
    }
  };

  const renderRightActions = (task: Task) => (
    <TouchableOpacity
      style={[styles.deleteAction, { backgroundColor: theme.colors.error }]}
      onPress={() => handleDeleteTask(task.id)}
    >
      <IconButton icon="delete" iconColor="#FFF" size={24} />
      <Text style={styles.actionText}>Delete</Text>
    </TouchableOpacity>
  );

  const renderLeftActions = (task: Task) => (
    <TouchableOpacity
      style={[
        styles.completeAction,
        { backgroundColor: task.status === 'completed' ? theme.colors.warning : theme.colors.success },
      ]}
      onPress={() => handleToggleComplete(task)}
    >
      <IconButton
        icon={task.status === 'completed' ? 'undo' : 'check'}
        iconColor="#FFF"
        size={24}
      />
      <Text style={styles.actionText}>
        {task.status === 'completed' ? 'Undo' : 'Complete'}
      </Text>
    </TouchableOpacity>
  );

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return theme.colors.priorityHigh;
      case 'medium':
        return theme.colors.priorityMedium;
      case 'low':
        return theme.colors.priorityLow;
      default:
        return theme.colors.primary;
    }
  };

  const renderTask = ({ item }: { item: Task }) => (
    <Animated.View entering={FadeInRight} exiting={FadeOutLeft} layout={Layout.springify()}>
      <Swipeable
        renderRightActions={() => renderRightActions(item)}
        renderLeftActions={() => renderLeftActions(item)}
        overshootRight={false}
        overshootLeft={false}
      >
        <Card
          style={[
            styles.taskCard,
            { backgroundColor: theme.colors.card },
            item.status === 'completed' && styles.completedCard,
          ]}
          onPress={() => navigation.navigate('TaskDetails', { taskId: item.id })}
        >
          <Card.Content>
            <View style={styles.taskHeader}>
              <View style={styles.taskTitleContainer}>
                <Text
                  variant="titleMedium"
                  style={[
                    styles.taskTitle,
                    item.status === 'completed' && styles.completedText,
                  ]}
                  numberOfLines={1}
                >
                  {item.title}
                </Text>
                <Badge
                  size={20}
                  style={[styles.priorityBadge, { backgroundColor: getPriorityColor(item.priority) }]}
                >
                  {item.priority.toUpperCase()}
                </Badge>
              </View>
            </View>

            {item.description ? (
              <Text
                variant="bodyMedium"
                style={[styles.taskDescription, { color: theme.colors.textSecondary }]}
                numberOfLines={2}
              >
                {item.description}
              </Text>
            ) : null}

            <View style={styles.taskFooter}>
              <Chip
                icon="calendar"
                compact
                style={styles.dateChip}
                textStyle={{ fontSize: 12 }}
              >
                {new Date(item.dueDate).toLocaleDateString()}
              </Chip>
              <Chip
                icon={item.status === 'completed' ? 'check-circle' : 'clock-outline'}
                compact
                style={[
                  styles.statusChip,
                  {
                    backgroundColor:
                      item.status === 'completed'
                        ? theme.colors.statusCompleted
                        : theme.colors.statusPending,
                  },
                ]}
                textStyle={{ fontSize: 12, color: '#FFF' }}
              >
                {item.status}
              </Chip>
            </View>
          </Card.Content>
        </Card>
      </Swipeable>
    </Animated.View>
  );

  const allCount = tasks.length;
  const completedCount = tasks.filter((t) => t.status === 'completed').length;
  const pendingCount = tasks.filter((t) => t.status === 'pending').length;

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Searchbar
        placeholder="Search tasks..."
        onChangeText={setSearchQuery}
        value={searchQuery}
        style={styles.searchbar}
      />

      <View style={styles.filterContainer}>
        <Chip
          selected={filter === 'all'}
          onPress={() => setFilter('all')}
          style={styles.filterChip}
          showSelectedCheck
        >
          All ({allCount})
        </Chip>
        <Chip
          selected={filter === 'completed'}
          onPress={() => setFilter('completed')}
          style={styles.filterChip}
          showSelectedCheck
        >
          Completed ({completedCount})
        </Chip>
        <Chip
          selected={filter === 'pending'}
          onPress={() => setFilter('pending')}
          style={styles.filterChip}
          showSelectedCheck
        >
          Pending ({pendingCount})
        </Chip>
      </View>

      <FlatList
        data={filteredTasks}
        renderItem={renderTask}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text variant="headlineSmall" style={{ color: theme.colors.textSecondary }}>
              No tasks found
            </Text>
            <Text variant="bodyMedium" style={{ color: theme.colors.textSecondary, marginTop: 8 }}>
              {filter === 'all' ? 'Create your first task!' : `No ${filter} tasks`}
            </Text>
          </View>
        }
      />

      <FAB
        icon="plus"
        style={[styles.fab, { backgroundColor: theme.colors.primary }]}
        onPress={() => navigation.navigate('AddTask')}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  searchbar: {
    margin: 16,
    elevation: 2,
  },
  filterContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingBottom: 12,
    gap: 8,
  },
  filterChip: {
    flex: 1,
  },
  listContent: {
    padding: 16,
    paddingBottom: 80,
  },
  taskCard: {
    marginBottom: 12,
    elevation: 2,
  },
  completedCard: {
    opacity: 0.7,
  },
  taskHeader: {
    marginBottom: 8,
  },
  taskTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  taskTitle: {
    flex: 1,
    fontWeight: '600',
  },
  completedText: {
    textDecorationLine: 'line-through',
    opacity: 0.6,
  },
  priorityBadge: {
    marginLeft: 8,
  },
  taskDescription: {
    marginBottom: 12,
  },
  taskFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  dateChip: {
    height: 28,
  },
  statusChip: {
    height: 28,
  },
  deleteAction: {
    justifyContent: 'center',
    alignItems: 'center',
    width: 100,
    marginBottom: 12,
    borderRadius: 12,
  },
  completeAction: {
    justifyContent: 'center',
    alignItems: 'center',
    width: 100,
    marginBottom: 12,
    borderRadius: 12,
  },
  actionText: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: '600',
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  fab: {
    position: 'absolute',
    right: 16,
    bottom: 16,
  },
});
