import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, Alert } from 'react-native';
import { Text, Card, Button, Chip, useTheme, IconButton, Divider } from 'react-native-paper';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { RootStackParamList, Task } from '../types';
import { getTaskById, updateTask, deleteTask } from '../services/database';
import * as Haptics from 'expo-haptics';
import Animated, { FadeIn, SlideInRight } from 'react-native-reanimated';

type TaskDetailsScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'TaskDetails'>;
  route: RouteProp<RootStackParamList, 'TaskDetails'>;
};

export default function TaskDetailsScreen({ navigation, route }: TaskDetailsScreenProps) {
  const theme = useTheme();
  const { taskId } = route.params;
  const [task, setTask] = useState<Task | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadTask();
  }, [taskId]);

  const loadTask = async () => {
    try {
      const taskData = await getTaskById(taskId);
      setTask(taskData);
    } catch (error) {
      console.error('Error loading task:', error);
    }
  };

  const handleToggleStatus = async () => {
    if (!task) return;

    setLoading(true);
    try {
      const newStatus = task.status === 'completed' ? 'pending' : 'completed';
      await updateTask(task.id, { status: newStatus });
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      await loadTask();
    } catch (error) {
      console.error('Error updating task:', error);
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = () => {
    Alert.alert('Delete Task', 'Are you sure you want to delete this task?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          try {
            await deleteTask(taskId);
            await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
            navigation.goBack();
          } catch (error) {
            console.error('Error deleting task:', error);
          }
        },
      },
    ]);
  };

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

  if (!task) {
    return (
      <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
        <Text>Loading...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Animated.View entering={FadeIn.duration(400)} style={styles.content}>
        <Card style={[styles.card, { backgroundColor: theme.colors.card }]}>
          <Card.Content>
            <View style={styles.header}>
              <Text variant="headlineSmall" style={styles.title}>
                {task.title}
              </Text>
              <IconButton
                icon="delete"
                iconColor={theme.colors.error}
                size={24}
                onPress={handleDelete}
              />
            </View>

            <Divider style={styles.divider} />

            <View style={styles.section}>
              <Text variant="titleSmall" style={styles.label}>
                Status
              </Text>
              <Chip
                icon={task.status === 'completed' ? 'check-circle' : 'clock-outline'}
                style={[
                  styles.statusChip,
                  {
                    backgroundColor:
                      task.status === 'completed'
                        ? theme.colors.statusCompleted
                        : theme.colors.statusPending,
                  },
                ]}
                textStyle={{ color: '#FFF', fontWeight: '600' }}
              >
                {task.status.toUpperCase()}
              </Chip>
            </View>

            <View style={styles.section}>
              <Text variant="titleSmall" style={styles.label}>
                Priority
              </Text>
              <Chip
                style={[styles.priorityChip, { backgroundColor: getPriorityColor(task.priority) }]}
                textStyle={{ color: '#FFF', fontWeight: '600' }}
              >
                {task.priority.toUpperCase()}
              </Chip>
            </View>

            <View style={styles.section}>
              <Text variant="titleSmall" style={styles.label}>
                Due Date
              </Text>
              <Animated.View entering={SlideInRight.duration(400)}>
                <Chip icon="calendar" style={styles.dateChip}>
                  {new Date(task.dueDate).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </Chip>
              </Animated.View>
            </View>

            {task.description ? (
              <>
                <Divider style={styles.divider} />
                <View style={styles.section}>
                  <Text variant="titleSmall" style={styles.label}>
                    Description
                  </Text>
                  <Text variant="bodyLarge" style={[styles.description, { color: theme.colors.text }]}>
                    {task.description}
                  </Text>
                </View>
              </>
            ) : null}

            <Divider style={styles.divider} />

            <View style={styles.metadata}>
              <View>
                <Text variant="bodySmall" style={{ color: theme.colors.textSecondary }}>
                  Created
                </Text>
                <Text variant="bodyMedium">
                  {new Date(task.createdAt).toLocaleDateString()}
                </Text>
              </View>
              <View>
                <Text variant="bodySmall" style={{ color: theme.colors.textSecondary }}>
                  Updated
                </Text>
                <Text variant="bodyMedium">
                  {new Date(task.updatedAt).toLocaleDateString()}
                </Text>
              </View>
            </View>
          </Card.Content>
        </Card>

        <Button
          mode="contained"
          onPress={handleToggleStatus}
          loading={loading}
          disabled={loading}
          icon={task.status === 'completed' ? 'undo' : 'check'}
          style={styles.actionButton}
          contentStyle={styles.buttonContent}
        >
          {task.status === 'completed' ? 'Mark as Pending' : 'Mark as Completed'}
        </Button>
      </Animated.View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 16,
  },
  card: {
    elevation: 2,
    marginBottom: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  title: {
    flex: 1,
    fontWeight: 'bold',
  },
  divider: {
    marginVertical: 16,
  },
  section: {
    marginBottom: 16,
  },
  label: {
    marginBottom: 8,
    fontWeight: '600',
    opacity: 0.7,
  },
  statusChip: {
    alignSelf: 'flex-start',
  },
  priorityChip: {
    alignSelf: 'flex-start',
  },
  dateChip: {
    alignSelf: 'flex-start',
  },
  description: {
    lineHeight: 24,
  },
  metadata: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  actionButton: {
    marginVertical: 8,
  },
  buttonContent: {
    paddingVertical: 8,
  },
});
