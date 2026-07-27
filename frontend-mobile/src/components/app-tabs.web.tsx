// Import tab navigation components from Expo Router UI

import {
  Tabs,
  TabList,
  TabTrigger,
  TabSlot,
  TabTriggerSlotProps,
  TabListProps,
} from 'expo-router/ui';

// Import iOS/web icons
import { SymbolView } from 'expo-symbols';

// Import React Native hooks and components
import { Pressable, useColorScheme, View, StyleSheet } from 'react-native';

// Import reusable components
import { ExternalLink } from './external-link';
import { ThemedText } from './themed-text';
import { ThemedView } from './themed-view';

// Import theme constants
import { Colors, MaxContentWidth, Spacing } from '@/constants/theme';

// Creating the AppTabs component which is the top tab navigator for web
export default function AppTabs() {
  return (
    // main tab nav wrapper
    <Tabs>

      {/* displays the current page content */}
      <TabSlot style={{ height: '100%' }} />

      {/* area for tab buttons to be displayed */}
      <TabList asChild>

        {/* CustomTabList component which creates a tab list */}
        <CustomTabList>

          {/* Home tab - when user taps home expo route opens index.tsx inside */}
          <TabTrigger name="home" href="/" asChild>

            {/* TabButton component which creates a tab button */}
            <TabButton>Home</TabButton>
          </TabTrigger>

          {/* create trip tab - when user taps create expo route opens create.tsx inside */}
          <TabTrigger name="create" href="/create" asChild>
            <TabButton>Create</TabButton>
          </TabTrigger>

          {/* alerts tab - when user taps alerts expo route opens alerts.tsx inside */}
          <TabTrigger name="alerts" href="/alerts" asChild>
            <TabButton>Alerts</TabButton>
          </TabTrigger>

        </CustomTabList>
      </TabList>
    </Tabs>
  );
}

// TabButton component which creates a tab button
export function TabButton({ children, isFocused, ...props }: TabTriggerSlotProps) {
  return (
    //  determines the style based on if the tab is focused or not
    <Pressable {...props} style={({ pressed }) => pressed && styles.pressed}>
      {/* displays the current page content */}
      <ThemedView
        // sets the style based on if the tab is focused or not
        type={isFocused ? 'backgroundSelected' : 'backgroundElement'}
        // styles the tab button
        style={styles.tabButtonView}>
          {/* displays the current page content */}
        <ThemedText type="small" themeColor={isFocused ? 'text' : 'textSecondary'}>
          {/* the label for the tab button */}
          {children}
        </ThemedText>
      </ThemedView>
    </Pressable>
  );
}

// CustomTabList component which creates a tab list
export function CustomTabList(props: TabListProps) {
  // checks the color theme of the phone
  const scheme = useColorScheme();
  // chooses the right color based on the phone theme
  const colors = Colors[scheme === 'unspecified' ? 'light' : scheme];

  return (
    // styles the tab list container
    <View {...props} style={styles.tabListContainer}>
      <ThemedView type="backgroundElement" style={styles.innerContainer}>
        {/* shows the brand name */}
        <ThemedText type="smallBold" style={styles.brandText}>
          GoAhead
        </ThemedText>

        {/* shows all the tab buttons */}
        {props.children}

        {/* button to open the expo docs */}
        <ExternalLink href="https://docs.expo.dev" asChild>
            {/* pressable component for the button */}
          <Pressable style={styles.externalPressable}>
            {/* shows the docs link text */}
            <ThemedText type="link">Docs</ThemedText>
            {/* shows the docs link icon */}
            <SymbolView
              tintColor={colors.text}
              name={{ ios: 'arrow.up.right.square', web: 'link' }}
              size={12}
            />
          </Pressable>
        </ExternalLink>
      </ThemedView>
    </View>
  );
}

// styles for the tab list container
const styles = StyleSheet.create({
  tabListContainer: {
    position: 'absolute',
    width: '100%',
    padding: Spacing.three,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
  },
  innerContainer: {
    paddingVertical: Spacing.two,
    paddingHorizontal: Spacing.five,
    borderRadius: Spacing.five,
    flexDirection: 'row',
    alignItems: 'center',
    flexGrow: 1,
    gap: Spacing.two,
    maxWidth: MaxContentWidth,
  },
  brandText: {
    marginRight: 'auto',
  },
  pressed: {
    opacity: 0.7,
  },
  tabButtonView: {
    paddingVertical: Spacing.one,
    paddingHorizontal: Spacing.three,
    borderRadius: Spacing.three,
  },
  externalPressable: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: Spacing.one,
    marginLeft: Spacing.three,
  },
});
