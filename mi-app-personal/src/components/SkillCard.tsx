
import { View, Text } from 'react-native'

interface SkillCardProps {
  emoji: string
  name: string
}

export function SkillCard({ emoji, name }: SkillCardProps) {
  return (
    <View className="bg-purple-50 rounded-lg p-4 mb-3 flex-row items-center border border-purple-200 shadow-sm">
      <Text className="text-3xl mr-3">{emoji}</Text>
      <Text className="text-lg font-semibold text-gray-800 flex-1">{name}</Text>
    </View>
  )
}