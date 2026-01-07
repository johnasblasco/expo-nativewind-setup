import { HelloWave } from '@/components/hello-wave';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { Image } from 'expo-image';
import { Link } from 'expo-router';
import { Platform, Text, View } from 'react-native';

export default function HomeScreen() {
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#A1CEDC', dark: '#1D3D47' }}
      headerImage={
        <Image
          source={require('@/assets/images/partial-react-logo.png')}
          className="absolute -bottom-6 -right-6 h-[200px] w-[320px] opacity-80"
          contentFit="contain"
        />
      }
    >
      {/* HERO */}
      <View className="px-6 pt-6 pb-8">
        <View className="flex-row items-center gap-2 mb-2">
          <Text className="text-3xl font-bold text-red-700 dark:text-red-400">
            Welcome to Expo + React Native!
          </Text>
          <HelloWave />
        </View>

        <Text className="text-base text-gray-700 dark:text-gray-300">
          Get up and running in minutes. Follow the steps below to explore and reset
          the project anytime.
        </Text>
      </View>

      {/* TIMELINE */}
      <View className="px-6">
        {/* Step 1 */}
        <View className="flex-row gap-4 mb-6">
          <View className="h-8 w-8 rounded-full bg-blue-500 items-center justify-center">
            <Text className="text-white font-bold">1</Text>
          </View>

          <View className="flex-1">
            <Text className="text-lg font-semibold text-gray-900 dark:text-gray-100">
              Try it out
            </Text>

            <Text className="mt-1 text-gray-700 dark:text-gray-300">
              Edit{' '}
              <Text className="font-semibold">
                app/(tabs)/index.tsx
              </Text>{' '}
              and press{' '}
              <Text className="font-semibold">
                {Platform.select({
                  ios: 'cmd + d',
                  android: 'cmd + m',
                  web: 'F12',
                })}
              </Text>{' '}
              to open developer tools.
            </Text>
          </View>
        </View>

        {/* Step 2 */}
        <View className="flex-row gap-4 mb-6">
          <View className="h-8 w-8 rounded-full bg-green-500 items-center justify-center">
            <Text className="text-white font-bold">2</Text>
          </View>

          <View className="flex-1">
            <Link href="/modal">
              <Link.Trigger>
                <Text className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                  Explore features
                </Text>
              </Link.Trigger>

              <Link.Preview />
              <Link.Menu>
                <Link.MenuAction title="Action" icon="cube" onPress={() => alert('Action')} />
                <Link.MenuAction
                  title="Share"
                  icon="square.and.arrow.up"
                  onPress={() => alert('Share')}
                />
                <Link.Menu title="More" icon="ellipsis">
                  <Link.MenuAction
                    title="Delete"
                    icon="trash"
                    destructive
                    onPress={() => alert('Delete')}
                  />
                </Link.Menu>
              </Link.Menu>
            </Link>

            <Text className="mt-1 text-gray-700 dark:text-gray-300">
              Tap the Explore tab to see what’s included in this starter app.
            </Text>
          </View>
        </View>

        {/* Step 3 */}
        <View className="flex-row gap-4 mb-10">
          <View className="h-8 w-8 rounded-full bg-purple-500 items-center justify-center">
            <Text className="text-white font-bold">3</Text>
          </View>

          <View className="flex-1">
            <Text className="text-lg font-semibold text-gray-900 dark:text-gray-100">
              Reset anytime
            </Text>

            <Text className="mt-1 text-gray-700 dark:text-gray-300">
              Run{' '}
              <Text className="font-semibold">
                npm run reset-project
              </Text>{' '}
              to start fresh. Your current app will be moved to{' '}
              <Text className="font-semibold">
                app-example
              </Text>.
            </Text>
          </View>
        </View>
      </View>
    </ParallaxScrollView>
  );
}
