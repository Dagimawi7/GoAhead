// Bottom nav bar for mobile app

// Import NativeTabs so we can create a bottom navigation bar in the app
import { NativeTabs } from 'expo-router/unstable-native-tabs'; 

// Import a React Native hook that detects if the phone is using light or dark mode
import { useColorScheme } from 'react-native'; 

// Import our custom colors from our theme file
import { Colors } from '@/constants/theme';

// Creating the AppTabs component which is the bottom tab navigator for the app
export default function AppTabs() {

  // Check the user's phone theme dark, light, or unspecified and returns one 
  const scheme = useColorScheme(); 
  // choose the right color based on the phone theme. if theme is unknown use light mode
  const colors = Colors[scheme === 'unspecified' ? 'light' : scheme];


  return (
    // creating the bottom tab nav container 
    <NativeTabs

      // setting the color theme based on the user's phone theme
      backgroundColor={colors.background}

      // sets the color of the selected tab indicator
      indicatorColor={colors.backgroundElement}

      // sets the color of the labels
      labelStyle={{ selected: { color: colors.text } }}>
      
      {/* 1. Home Tab - when user taps home expo route opnes index.tsx inside */}
      <NativeTabs.Trigger name="index">

        {/* Label for the tab */}
        <NativeTabs.Trigger.Label>Home</NativeTabs.Trigger.Label>

        {/* Icon for the tab */}
        <NativeTabs.Trigger.Icon
          // The image to use for the icon
          src={require('@/assets/images/tabIcons/home.png')}
          
          // Rendering mode for the icon
          renderingMode="template"
        />
      </NativeTabs.Trigger>

      {/* 2. Create Trip Tab - when user taps create expo route opens create.tsx inside */}
      <NativeTabs.Trigger name="create">
        <NativeTabs.Trigger.Label>Create</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          src={require('@/assets/images/tabIcons/create.png')} 
          renderingMode="template"
        />
      </NativeTabs.Trigger>

      {/* 3. Alerts Tab - when user taps alerts expo route opens alerts.tsx inside*/}
      <NativeTabs.Trigger name="alerts">
        <NativeTabs.Trigger.Label>Alerts</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          src={require('@/assets/images/tabIcons/alerts.png')}
          renderingMode="template"
        />
      </NativeTabs.Trigger>
      
    </NativeTabs>
  );
}
