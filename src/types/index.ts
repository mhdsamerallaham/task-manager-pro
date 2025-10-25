export interface Task {
  id: string;
  title: string;
  description: string;
  status: 'pending' | 'completed';
  priority: 'low' | 'medium' | 'high';
  dueDate: string;
  createdAt: string;
  updatedAt: string;
}

export interface User {
  email: string;
  isLoggedIn: boolean;
}

export type RootStackParamList = {
  Login: undefined;
  MainTabs: undefined;
  TaskDetails: { taskId: string };
  AddTask: undefined;
};

export type TabParamList = {
  Home: undefined;
  Settings: undefined;
};
