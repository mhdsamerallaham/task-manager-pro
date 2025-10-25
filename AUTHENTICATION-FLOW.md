# Authentication Flow - AsyncStorage Implementation

## Overview
This app implements persistent authentication using **AsyncStorage** to save and retrieve login state locally.

---

## Implementation Details

### 1. Storage Service ([src/services/storage.ts](src/services/storage.ts))

```typescript
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEYS = {
  USER: '@user',
  THEME: '@theme',
};

// Save user login state
export const saveUser = async (email: string) => {
  await AsyncStorage.setItem(
    STORAGE_KEYS.USER,
    JSON.stringify({ email, isLoggedIn: true })
  );
};

// Retrieve user login state
export const getUser = async () => {
  const userStr = await AsyncStorage.getItem(STORAGE_KEYS.USER);
  return userStr ? JSON.parse(userStr) : null;
};

// Remove user (logout)
export const removeUser = async () => {
  await AsyncStorage.removeItem(STORAGE_KEYS.USER);
};
```

**Key Points:**
- Uses `@react-native-async-storage/async-storage` package
- Stores user data as JSON string with `isLoggedIn: true` flag
- Storage key: `@user`

---

### 2. Login Screen ([src/screens/LoginScreen.tsx:32](src/screens/LoginScreen.tsx#L32))

```typescript
const handleLogin = async () => {
  // Validate email and password
  const emailError = getErrorMessage('email', email);
  const passwordError = getErrorMessage('password', password);

  if (emailError || passwordError) {
    setErrors({ email: emailError, password: passwordError });
    return;
  }

  setLoading(true);
  try {
    // Save user to AsyncStorage ✅
    await saveUser(email);

    // Navigate to main app
    navigation.replace('MainTabs');
  } catch (error) {
    console.error('Login error:', error);
  }
};
```

**What happens when you login:**
1. ✅ Email & password validated
2. ✅ User data saved to AsyncStorage (`{ email, isLoggedIn: true }`)
3. ✅ Navigate to MainTabs (Home screen)

---

### 3. Navigation - Auth Check ([src/navigation/index.tsx:77](src/navigation/index.tsx#L77))

```typescript
const [initialRoute, setInitialRoute] = useState<'Login' | 'MainTabs'>('Login');

useEffect(() => {
  checkAuth();
}, []);

const checkAuth = async () => {
  try {
    // Check AsyncStorage for saved user ✅
    const user = await getUser();

    // If user exists and isLoggedIn = true, skip login screen
    if (user && user.isLoggedIn) {
      setInitialRoute('MainTabs');
    }
  } catch (error) {
    console.error('Error checking auth:', error);
  } finally {
    setIsLoading(false);
  }
};
```

**What happens on app start:**
1. ✅ App checks AsyncStorage for saved user
2. ✅ If `user.isLoggedIn === true` → Go to MainTabs
3. ✅ If no user found → Show Login screen

---

### 4. Logout ([src/screens/SettingsScreen.tsx:35](src/screens/SettingsScreen.tsx#L35))

```typescript
const handleLogout = () => {
  Alert.alert('Logout', 'Are you sure you want to logout?', [
    { text: 'Cancel', style: 'cancel' },
    {
      text: 'Logout',
      style: 'destructive',
      onPress: async () => {
        // Remove user from AsyncStorage ✅
        await removeUser();

        // Reset navigation to Login screen
        navigation.reset({
          index: 0,
          routes: [{ name: 'Login' as never }],
        });
      },
    },
  ]);
};
```

**What happens when you logout:**
1. ✅ User data removed from AsyncStorage
2. ✅ Navigation reset to Login screen
3. ✅ Next app launch will show Login screen

---

## How to Test Persistence

### Test 1: Login Persistence
1. **Login** with any email (e.g., `test@test.com`) and password (6+ chars)
2. **Close the app** completely (swipe up in iOS app switcher)
3. **Reopen the app**
4. ✅ **You should see Home screen** (not Login screen!)

### Test 2: Logout Clears State
1. Go to **Settings tab**
2. Tap **Logout** button
3. Confirm logout
4. ✅ **Login screen appears**
5. Close and reopen app
6. ✅ **Login screen still appears** (state was cleared)

### Test 3: Video Demonstration Points
When recording your video, demonstrate:
1. **Login flow**: "When I login, the app saves my session to AsyncStorage"
2. **Show code**: Point to `saveUser(email)` in LoginScreen.tsx:32
3. **Close app**: "Let me close the app completely..."
4. **Reopen app**: "And when I reopen it, I'm still logged in because of AsyncStorage persistence"
5. **Show code**: Point to `checkAuth()` in navigation/index.tsx:77
6. **Logout**: "When I logout, AsyncStorage is cleared"
7. **Show code**: Point to `removeUser()` in SettingsScreen.tsx:35

---

## Data Structure in AsyncStorage

**Key:** `@user`

**Value (JSON string):**
```json
{
  "email": "test@test.com",
  "isLoggedIn": true
}
```

**After logout:** Key `@user` is deleted from AsyncStorage

---

## Code Locations Summary

| Feature | File | Line |
|---------|------|------|
| Save login state | [src/services/storage.ts](src/services/storage.ts) | 8-15 |
| Get login state | [src/services/storage.ts](src/services/storage.ts) | 17-25 |
| Remove login state | [src/services/storage.ts](src/services/storage.ts) | 27-34 |
| Login saves to AsyncStorage | [src/screens/LoginScreen.tsx](src/screens/LoginScreen.tsx) | 32 |
| App checks AsyncStorage on start | [src/navigation/index.tsx](src/navigation/index.tsx) | 77-88 |
| Logout clears AsyncStorage | [src/screens/SettingsScreen.tsx](src/screens/SettingsScreen.tsx) | 36 |

---

## Assignment Requirement: ✅ COMPLETED

> **"Save login state locally using AsyncStorage"**

**Evidence:**
1. ✅ Uses `@react-native-async-storage/async-storage` package
2. ✅ Saves user data with `isLoggedIn` flag on login
3. ✅ Checks AsyncStorage on app start to restore session
4. ✅ Clears AsyncStorage on logout
5. ✅ Persistent across app restarts

**Test it yourself:** Login → Close app → Reopen → Still logged in! 🎉
