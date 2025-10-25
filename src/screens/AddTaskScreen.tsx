import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, Platform, Modal } from 'react-native';
import { TextInput, Button, useTheme, HelperText, Chip, Text } from 'react-native-paper';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';
import { createTask } from '../services/database';
import { validateTaskTitle, getErrorMessage } from '../utils/validation';
import DateTimePicker from '@react-native-community/datetimepicker';
import * as Haptics from 'expo-haptics';

type AddTaskScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'AddTask'>;
};

export default function AddTaskScreen({ navigation }: AddTaskScreenProps) {
  const theme = useTheme();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<'low' | 'medium' | 'high'>('medium');
  const [dueDate, setDueDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [errors, setErrors] = useState({ title: '' });
  const [loading, setLoading] = useState(false);

  const handleSave = async () => {
    const titleError = getErrorMessage('title', title);

    if (titleError) {
      setErrors({ title: titleError });
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      return;
    }

    setLoading(true);
    try {
      await createTask({
        title,
        description,
        status: 'pending',
        priority,
        dueDate: dueDate.toISOString(),
      });

      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      navigation.goBack();
    } catch (error) {
      console.error('Error creating task:', error);
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      setLoading(false);
    }
  };

  const onDateChange = (event: any, selectedDate?: Date) => {
    if (Platform.OS === 'android') {
      setShowDatePicker(false);
    }
    if (selectedDate) {
      setDueDate(selectedDate);
    }
  };

  const confirmDate = () => {
    setShowDatePicker(false);
  };

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.form}>
        <TextInput
          label="Title *"
          value={title}
          onChangeText={(text) => {
            setTitle(text);
            setErrors({ ...errors, title: '' });
          }}
          mode="outlined"
          error={!!errors.title}
          style={styles.input}
          left={<TextInput.Icon icon="text" />}
        />
        <HelperText type="error" visible={!!errors.title}>
          {errors.title}
        </HelperText>

        <TextInput
          label="Description"
          value={description}
          onChangeText={setDescription}
          mode="outlined"
          multiline
          numberOfLines={4}
          style={styles.input}
          left={<TextInput.Icon icon="text-box" />}
        />

        <Text variant="titleSmall" style={styles.sectionTitle}>
          Priority
        </Text>
        <View style={styles.priorityContainer}>
          <Chip
            selected={priority === 'low'}
            onPress={() => setPriority('low')}
            style={[styles.priorityChip, priority === 'low' && { backgroundColor: theme.colors.priorityLow }]}
            textStyle={priority === 'low' && { color: '#FFF' }}
          >
            Low
          </Chip>
          <Chip
            selected={priority === 'medium'}
            onPress={() => setPriority('medium')}
            style={[
              styles.priorityChip,
              priority === 'medium' && { backgroundColor: theme.colors.priorityMedium },
            ]}
            textStyle={priority === 'medium' && { color: '#000' }}
          >
            Medium
          </Chip>
          <Chip
            selected={priority === 'high'}
            onPress={() => setPriority('high')}
            style={[styles.priorityChip, priority === 'high' && { backgroundColor: theme.colors.priorityHigh }]}
            textStyle={priority === 'high' && { color: '#FFF' }}
          >
            High
          </Chip>
        </View>

        <Text variant="titleSmall" style={styles.sectionTitle}>
          Due Date
        </Text>
        <Button
          mode="outlined"
          onPress={() => setShowDatePicker(true)}
          icon="calendar"
          style={styles.dateButton}
          contentStyle={styles.dateButtonContent}
        >
          {dueDate.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
          })}
        </Button>

        {showDatePicker && Platform.OS === 'ios' && (
          <Modal
            transparent
            animationType="slide"
            visible={showDatePicker}
            onRequestClose={() => setShowDatePicker(false)}
          >
            <View style={styles.modalOverlay}>
              <View style={[styles.modalContent, { backgroundColor: theme.colors.surface }]}>
                <View style={styles.modalHeader}>
                  <Text variant="titleLarge" style={styles.modalTitle}>
                    Select Due Date
                  </Text>
                </View>
                <DateTimePicker
                  value={dueDate}
                  mode="date"
                  display="spinner"
                  onChange={onDateChange}
                  minimumDate={new Date()}
                  textColor={theme.dark ? '#FFFFFF' : '#000000'}
                />
                <Button
                  mode="contained"
                  onPress={confirmDate}
                  style={styles.confirmButton}
                >
                  Confirm
                </Button>
              </View>
            </View>
          </Modal>
        )}

        {showDatePicker && Platform.OS === 'android' && (
          <DateTimePicker
            value={dueDate}
            mode="date"
            display="default"
            onChange={onDateChange}
            minimumDate={new Date()}
          />
        )}

        <View style={styles.buttonContainer}>
          <Button
            mode="outlined"
            onPress={() => navigation.goBack()}
            style={styles.cancelButton}
            disabled={loading}
          >
            Cancel
          </Button>
          <Button
            mode="contained"
            onPress={handleSave}
            loading={loading}
            disabled={loading}
            style={styles.saveButton}
          >
            Save Task
          </Button>
        </View>
      </View>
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
  form: {
    gap: 8,
  },
  input: {
    marginBottom: 4,
  },
  sectionTitle: {
    marginTop: 16,
    marginBottom: 8,
    fontWeight: '600',
  },
  priorityContainer: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 8,
  },
  priorityChip: {
    flex: 1,
  },
  dateButton: {
    marginBottom: 16,
  },
  dateButtonContent: {
    paddingVertical: 8,
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 24,
  },
  cancelButton: {
    flex: 1,
  },
  saveButton: {
    flex: 2,
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    paddingBottom: 40,
  },
  modalHeader: {
    marginBottom: 16,
  },
  modalTitle: {
    fontWeight: '600',
    textAlign: 'center',
  },
  confirmButton: {
    marginTop: 16,
  },
});
