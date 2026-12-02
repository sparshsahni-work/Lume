import { Text, View } from "react-native";

export default function Index() {
  return (
    <View className="flex-1 items-center justify-center bg-white">
      <Text className="text-xl font-bold text-blue-500">
        Welcome to Nativewind!
      </Text>
      <Text className='mt-2 h2 text-center color-lingua-purple '>
        Edit <Text className='font-bold'>src/app/index.tsx</Text> to get started.
      </Text>
    </View>
  );
}