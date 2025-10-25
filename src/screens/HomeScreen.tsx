import React, { useState, useEffect, useCallback, useRef } from 'react';
import { View, StyleSheet, FlatList, RefreshControl, TouchableOpacity, Alert, Animated } from 'react-native';
import { Text, FAB, Chip, Searchbar, useTheme, Badge, Card, IconButton } from 'react-native-paper';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';
import { Task } from '../types';
import { getAllTasks, deleteTask, updateTask } from '../services/database';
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

  const AnimatedTaskCard = ({ item, index }: { item: Task; index: number }) => {
    const fadeAnim = useRef(new Animated.Value(0)).current;
    const slideAnim = useRef(new Animated.Value(50)).current;

    useEffect(() => {
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 400,
          delay: index * 100,
          useNativeDriver: true,
        }),
        Animated.spring(slideAnim, {
          toValue: 0,
          tension: 50,
          friction: 7,
          delay: index * 100,
          useNativeDriver: true,
        }),
      ]).start();
    }, []);

    return (
      <Animated.View
        style={{
          opacity: fadeAnim,
          transform: [{ translateY: slideAnim }],
        }}
      >
        <Swipeable
          renderRightActions={() => renderRightActions(item)}
          renderLeftActions={() => renderLeftActions(item)}
          overshootRight={false}
          overshootLeft={false}
        >
          <View style={styles.taskCardWrapper}>
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() => navigation.navigate('TaskDetails', { taskId: item.id })}
              style={[
                styles.taskCard,
                {
                  backgroundColor: `${getPriorityColor(item.priority)}15`,
                  borderColor: getPriorityColor(item.priority),
                },
                item.status === 'completed' && styles.completedCard,
              ]}
            >
              {/* Priority Indicator Strip */}
              <View style={[styles.priorityStrip, { backgroundColor: getPriorityColor(item.priority) }]} />

              {/* Card Content */}
              <View style={styles.cardContent}>
                {/* Header Row */}
                <View style={styles.cardHeader}>
                  <View style={styles.headerLeft}>
                    <View
                      style={[
                        styles.checkboxCircle,
                        { borderColor: getPriorityColor(item.priority) },
                        item.status === 'completed' && {
                          backgroundColor: getPriorityColor(item.priority),
                          borderColor: getPriorityColor(item.priority),
                        }
                      ]}
                    >
                      {item.status === 'completed' && (
                        <IconButton
                          icon="check"
                          iconColor="#FFF"
                          size={16}
                          style={styles.checkIconInside}
                        />
                      )}
                    </View>
                    <View style={styles.titleSection}>
                      <Text
                        variant="titleMedium"
                        style={[
                          styles.taskTitle,
                          { color: getPriorityColor(item.priority) },
                          item.status === 'completed' && styles.completedText,
                        ]}
                        numberOfLines={2}
                      >
                        {item.title}
                      </Text>
                      {item.description && (
                        <Text
                          variant="bodySmall"
                          style={styles.taskDescription}
                          numberOfLines={2}
                        >
                          {item.description}
                        </Text>
                      )}
                    </View>
                  </View>
                </View>

                {/* Footer Row */}
                <View style={styles.cardFooter}>
                  <View style={styles.footerInfo}>
                    <View style={[styles.priorityBadge, { backgroundColor: getPriorityColor(item.priority) }]}>
                      <Text style={styles.priorityBadgeText}>
                        {item.priority.toUpperCase()}
                      </Text>
                    </View>
                    <View style={styles.dateContainer}>
                      <IconButton
                        icon="calendar"
                        size={14}
                        iconColor={theme.colors.textSecondary}
                        style={styles.dateIcon}
                      />
                      <Text variant="bodySmall" style={{ color: theme.colors.textSecondary, fontSize: 12 }}>
                        {new Date(item.dueDate).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric',
                        })}
                      </Text>
                    </View>
                  </View>
                  {item.status === 'completed' && (
                    <View style={[styles.completedBadge, { backgroundColor: theme.colors.success }]}>
                      <IconButton icon="check-circle" size={12} iconColor="#FFF" style={styles.badgeIcon} />
                      <Text style={styles.completedBadgeText}>DONE</Text>
                    </View>
                  )}
                </View>
              </View>
            </TouchableOpacity>
          </View>
      </Swipeable>
      </Animated.View>
    );
  };

  const renderTask = ({ item, index }: { item: Task; index: number }) => (
    <AnimatedTaskCard item={item} index={index} />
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
  taskCardWrapper: {
    marginBottom: 16,
  },
  taskCard: {
    borderRadius: 16,
    borderWidth: 2,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
  },
  completedCard: {
    opacity: 0.7,
  },
  priorityStrip: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: 6,
  },
  cardContent: {
    padding: 16,
    paddingLeft: 22,
  },
  cardHeader: {
    marginBottom: 12,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  checkboxCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 3,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
    marginTop: 2,
  },
  checkIconInside: {
    margin: 0,
    padding: 0,
  },
  titleSection: {
    flex: 1,
  },
  taskTitle: {
    fontWeight: '700',
    fontSize: 17,
    lineHeight: 24,
  },
  completedText: {
    textDecorationLine: 'line-through',
    opacity: 0.5,
  },
  taskDescription: {
    marginTop: 6,
    opacity: 0.7,
    lineHeight: 18,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 4,
  },
  footerInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  priorityBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  priorityBadgeText: {
    color: '#FFF',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  dateContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dateIcon: {
    margin: 0,
    padding: 0,
    marginRight: -6,
  },
  completedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  badgeIcon: {
    margin: 0,
    padding: 0,
    marginRight: -4,
  },
  completedBadgeText: {
    color: '#FFF',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.5,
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
