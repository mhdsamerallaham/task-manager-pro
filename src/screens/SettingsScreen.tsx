import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, Alert } from 'react-native';
import { List, Switch, useTheme, Button, Divider, Avatar, Text } from 'react-native-paper';
import { getUser, removeUser } from '../services/storage';
import { useNavigation } from '@react-navigation/native';
import Animated, { FadeInDown } from 'react-native-reanimated';

type SettingsScreenProps = {
  isDark: boolean;
  toggleTheme: () => void;
};

export default function SettingsScreen({ isDark, toggleTheme }: SettingsScreenProps) {
  const theme = useTheme();
  const navigation = useNavigation();
  const [userEmail, setUserEmail] = useState('');

  useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    const user = await getUser();
    if (user) {
      setUserEmail(user.email);
    }
  };

  const handleLogout = () => {
    Alert.alert('Logout', 'Are you sure you want to logout?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Logout',
        style: 'destructive',
        onPress: async () => {
          await removeUser();
          navigation.reset({
            index: 0,
            routes: [{ name: 'Login' as never }],
          });
        },
      },
    ]);
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Animated.View entering={FadeInDown.duration(400)}>
        <View style={[styles.profileSection, { backgroundColor: theme.colors.surface }]}>
          <Avatar.Text size={64} label={userEmail.charAt(0).toUpperCase()} />
          <Text variant="titleLarge" style={styles.emailText}>
            {userEmail}
          </Text>
        </View>

        <List.Section>
          <List.Subheader>Appearance</List.Subheader>
          <List.Item
            title="Dark Mode"
            description="Enable dark theme"
            left={(props) => <List.Icon {...props} icon="theme-light-dark" />}
            right={() => <Switch value={isDark} onValueChange={toggleTheme} />}
          />
        </List.Section>

        <Divider />

        <List.Section>
          <List.Subheader>About</List.Subheader>
          <List.Item
            title="Version"
            description="1.0.0"
            left={(props) => <List.Icon {...props} icon="information" />}
          />
          <List.Item
            title="Developer"
            description="Built with React Native"
            left={(props) => <List.Icon {...props} icon="code-tags" />}
          />
        </List.Section>

        <Divider />

        <View style={styles.buttonContainer}>
          <Button
            mode="contained"
            onPress={handleLogout}
            icon="logout"
            buttonColor={theme.colors.error}
            style={styles.logoutButton}
            contentStyle={styles.buttonContent}
          >
            Logout
          </Button>
        </View>
      </Animated.View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  profileSection: {
    alignItems: 'center',
    padding: 24,
    marginBottom: 8,
  },
  emailText: {
    marginTop: 12,
    fontWeight: '600',
  },
  buttonContainer: {
    padding: 16,
    marginTop: 16,
  },
  logoutButton: {
    marginVertical: 8,
  },
  buttonContent: {
    paddingVertical: 8,
  },
});
