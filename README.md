# Task Manager Pro

A beautiful, feature-rich task management mobile application built with React Native, TypeScript, and modern best practices.

## Features

### Core Functionality
- **Authentication Flow**: Email/password login with form validation and local state persistence
- **Task Management**: Full CRUD operations for tasks with SQLite database
- **Advanced Filtering**: Filter tasks by status (All, Completed, Pending) with real-time counters
- **Search**: Instant search across task titles and descriptions
- **Swipe Actions**:
  - Swipe left to delete tasks
  - Swipe right to mark as completed/pending
- **Pull to Refresh**: Refresh task list with native pull-to-refresh gesture

### UI/UX
- **Dark Mode**: Full theme support with persistent preference
- **Smooth Animations**: Fade-in and slide-up animations for task list items using React Native Animated API
- **Haptic Feedback**: Native haptic feedback for user interactions
- **Material Design**: Clean, modern UI with React Native Paper
- **Priority Levels**: Visual priority indicators (Low, Medium, High)
- **Status Badges**: Clear visual status indicators

### Additional Features
- **Tab Navigation**: Home and Settings screens
- **Task Details**: Comprehensive task view with metadata
- **Date Picker**: Native iOS date picker for due dates
- **Form Validation**: Real-time validation for all inputs
- **Empty States**: Helpful messages when no tasks exist
- **Responsive Design**: Optimized for all iOS devices

## Tech Stack

- **Framework**: React Native (Expo)
- **Language**: TypeScript (strict mode)
- **Navigation**: React Navigation v6
  - Native Stack Navigator
  - Bottom Tab Navigator
- **Database**: SQLite (expo-sqlite)
- **State Management**: React Hooks
- **UI Library**: React Native Paper (Material Design)
- **Animations**: React Native Animated API
- **Gestures**: React Native Gesture Handler (for swipe actions)
- **Storage**: AsyncStorage
- **Testing**: Jest + React Native Testing Library
- **Icons**: React Native Vector Icons

## Project Structure

```
task-manager-pro/
├── src/
│   ├── components/          # Reusable UI components
│   ├── screens/            # Screen components
│   │   ├── LoginScreen.tsx
│   │   ├── HomeScreen.tsx
│   │   ├── AddTaskScreen.tsx
│   │   ├── TaskDetailsScreen.tsx
│   │   └── SettingsScreen.tsx
│   ├── navigation/         # Navigation configuration
│   ├── services/           # Business logic
│   │   ├── database.ts     # SQLite operations
│   │   └── storage.ts      # AsyncStorage operations
│   ├── hooks/              # Custom React hooks
│   ├── theme/              # Theme configuration
│   │   ├── colors.ts       # Color palette
│   │   └── index.ts        # Theme setup
│   ├── utils/              # Helper functions
│   │   ├── validation.ts   # Form validation
│   │   └── __tests__/      # Unit tests
│   ├── types/              # TypeScript type definitions
│   └── constants/          # App constants
├── assets/                 # Images, fonts, etc.
├── App.tsx                 # Root component
├── app.json               # Expo configuration
├── babel.config.js        # Babel configuration
├── package.json           # Dependencies
└── README.md             # This file
```

## Installation

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- iOS device with Expo Go app installed

### Steps

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd task-manager-pro
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Run on your iOS device**
   - Install **Expo Go** from the App Store
   - Scan the QR code with your iPhone camera
   - The app will open in Expo Go

## Usage

### Login
1. Enter any email address (format validation required)
2. Enter a password (minimum 6 characters)
3. Tap "Login" to access the app

### Managing Tasks
1. **Create Task**: Tap the "+" FAB button on the home screen
2. **View Task**: Tap any task card to see full details
3. **Edit Status**: Swipe right on a task or use the details screen
4. **Delete Task**: Swipe left on a task
5. **Filter Tasks**: Use the chips at the top (All, Completed, Pending)
6. **Search**: Type in the search bar to filter tasks
7. **Refresh**: Pull down on the task list to refresh

### Settings
- Toggle dark mode on/off
- View app version and developer info
- Logout from your account

## Database Schema

### Tasks Table
```sql
CREATE TABLE tasks (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  status TEXT NOT NULL,        -- 'pending' | 'completed'
  priority TEXT NOT NULL,       -- 'low' | 'medium' | 'high'
  dueDate TEXT NOT NULL,
  createdAt TEXT NOT NULL,
  updatedAt TEXT NOT NULL
);
```

## Testing

Run the test suite:
```bash
npm test
```

Run tests in watch mode:
```bash
npm test -- --watch
```

## Code Quality

- **TypeScript**: Strict type checking enabled
- **ESLint**: Code linting (if configured)
- **Prettier**: Code formatting (if configured)
- **Component Organization**: Separation of concerns
- **Reusable Components**: DRY principles
- **Error Handling**: Comprehensive error catching

## Performance Optimizations

- FlatList for efficient list rendering
- React.memo for component optimization
- useCallback for function memoization
- Native Animated API with `useNativeDriver: true` for 60 FPS animations
- Staggered animations (100ms delay between items) for smooth list appearance
- SQLite for fast local database operations

## Future Enhancements

- [ ] Task categories/tags
- [ ] Recurring tasks
- [ ] Notifications/reminders
- [ ] Task attachments
- [ ] Cloud sync
- [ ] Collaborative tasks
- [ ] Statistics dashboard
- [ ] Export/import functionality
- [ ] Widget support
- [ ] Siri shortcuts

## Known Limitations

- iOS only (as per requirements)
- Local storage only (no cloud backup)
- Single user support
- No offline conflict resolution

## Troubleshooting

### App won't start
- Make sure all dependencies are installed: `npm install`
- Clear cache: `npx expo start -c`

### Database errors
- Reset app data by uninstalling and reinstalling
- Check console for error messages

### Animations not smooth
- Animations use React Native's Animated API with `useNativeDriver: true`
- Ensure device performance is good
- Restart the development server

## Development Notes

### Design Decisions
1. **SQLite over AsyncStorage**: Better performance for structured data
2. **React Native Paper**: Consistent Material Design across the app
3. **Tab Navigation**: Easy access to main features
4. **Swipe Actions**: Intuitive gesture-based interactions
5. **Haptic Feedback**: Enhanced user experience

### Challenges Overcome
- Swipeable component integration with animations
- Date picker implementation for iOS
- Dark mode theme switching
- SQLite database initialization
- Form validation with TypeScript

## Credits

Built with:
- React Native
- Expo
- TypeScript
- React Navigation
- React Native Paper
- React Native Animated API

## License

MIT License

## Contact

For questions or feedback, please open an issue on GitHub.

---

**Made with ❤️ for Upwork Assignment**
