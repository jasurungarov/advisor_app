import { COLORS } from "@/constants";
import { HeaderProps } from "@/constants/types";
import { useRouter } from "expo-router";
import { Bell } from "lucide-react-native";
import React from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";
import { Ionicons } from '@expo/vector-icons';

export default function Header({
  title,
  showBell,
  showLogo,
  showSearch,
}: HeaderProps) {
  const router = useRouter();
const { itemCount } = { itemCount: 4 }

  return (
    <View className="flex-row items-center justify-between py-3 bg-[#132a22] border-b border-primary">
      {/* left side */}
      <View className="flex-row items-center flex-1">
        {showLogo ? (
          <View className="flex-row justify-center items-center">
            <Image
              source={require("../assets/images/ac-logo.png")}
              style={{ width: 100, height: 34 }}
              resizeMode="contain"
            />
            <Text className="text-start text-white text-2xl -ml-6 font-bold">
              Ungarov Advisor
            </Text>
          </View>
        ) : (
          title && (
            <Text className="text-start px-4 text-white text-2xl font-bold">
              {title}
            </Text>
          )
        )}
        {!title && showSearch && <View className="flex-1" />}
      </View>
        
      {/* right side */}
      {showSearch && (
          <TouchableOpacity >
            <View className="flex-row items-center justify-center px-2 ">
              <Ionicons name='search' size={24} color={COLORS.surface} />
            </View> 
          </TouchableOpacity>
      )}
        
      {showBell && (
        <TouchableOpacity onPress={() => router.push("/(tabs)/total")} className='px-4'>
          <View className="relative ">
            <Bell size={24} color={COLORS.surface} />
            <View className='absolute -top-1 -right-1 bg-accent size-4 rounded-full items-center justify-center'>
              <Text className='text-white text-[10px] font-bold'>{itemCount}</Text>
            </View>
          </View>
        </TouchableOpacity>
      )}
    </View>
  );
}
