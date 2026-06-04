import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { Text } from '@/components/ui/text';
import { Stack } from 'expo-router';
import { MoonStarIcon, SunIcon } from 'lucide-react-native';
import { useColorScheme } from 'nativewind';
import * as React from 'react';
import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import useClima from '../src/hooks/useClima';

export default function Screen() {
  const { clima } = useClima();
  return (
    <>
      <Stack.Screen />

      <SafeAreaView className="color-background-white flex-1">
        <View className="color-background-white flex-1 items-center p-4">
          <View className="w-full flex-row justify-between">
            <Text>{clima}</Text>
            <Text>{clima}</Text>
            <Text>{clima}</Text>
          </View>

          <Text className="m-4 text-6xl">{climaActual.ciudad}</Text>
          <Icon as={SunIcon} size={100} />
        </View>
        <View className="color-background-white">
          <Text className="color-pink m-4 text-6xl">{climaActual.humedad}%</Text>
          <Text className="m-4 text-6xl">{climaActual.presionATM}</Text>
          <Text className="m-4 text-6xl">{climaActual.velocidadViento}k/h</Text>
        </View>
      </SafeAreaView>
    </>
  );
}
