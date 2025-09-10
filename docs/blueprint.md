# **App Name**: CampusConnect

## Core Features:

- User Authentication: Secure login and registration for students, teachers, and parents. Forgot password and optional social login. Store JWT tokens securely in AsyncStorage / SecureStore. Input validation using Yup + react-hook-form
- Dashboard Overview: Personalized dashboard with: Attendance summary (Today/Week/Month), Upcoming assignments, Recent notifications. Cards with white background, rounded corners, shadow, and padding. Bottom tab navigation: Home, Attendance, Assignments, Profile
- Profile Management: View and edit profile. Change password. Manage notification preferences. Scrollable layout with consistent spacing
- AI-Powered Schedule Generation: Enter course preferences. Generate optimal schedule balancing course load and personal time. Placeholder for Gemini / Genkit AI integration
- Notifications: In-app notifications and alerts for assignments, attendance, announcements. Push notifications via Firebase Cloud Messaging

## Style Guidelines:

- Primary: #4F46E5 (Deep Indigo) – centralized in /constants/colors.ts
- Accent: #FBBF24 (Golden Yellow) – centralized in /constants/colors.ts
- Background: #F9FAFB (Off-White) – centralized in /constants/colors.ts
- Headings: Poppins (via react-native-google-fonts or expo-font)
- Body: Inter (via react-native-google-fonts or expo-font)
- Use react-native-vector-icons or Expo Icons consistently
- Maintain consistent spacing and padding; sizes centralized in /constants/sizes.ts
- Fade-in for Splash screen
- Smooth navigation transitions
- Button feedback animations
- Subtle UI transitions