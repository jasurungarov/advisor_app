import { Tabs } from "expo-router";
import React from "react";
import { ChartNoAxesColumn, House, Sparkles, UserRound } from 'lucide-react-native';


export default function TabLayout() {
  return (
    <Tabs
    screenOptions={{
      headerShown: false,
      tabBarActiveTintColor:  "#10b981",
      tabBarInactiveTintColor: "#0b3d2e",
      tabBarShowLabel: false,
      tabBarStyle: {
        backgroundColor: "#fff",
        borderTopWidth: 1,
        borderTopColor: "#10b981",
        height: 70,
        paddingTop: 5,
      }
    }}
    >
      <Tabs.Screen
        name="index"
        options={{
          tabBarIcon: ({ color, focused }) => (
            <House
              size={26}
              color={color}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="start"
        options={{
          tabBarIcon: ({ color }) => (
            <Sparkles
              size={26}
              color={color}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="total"
        options={{
          tabBarIcon: ({ color, focused }) => (
            <ChartNoAxesColumn
              size={26}
              color={color}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="profile"
        options={{
          tabBarIcon: ({ color, focused }) => (
            <UserRound
              size={26}
              color={color}
            />
          ),
        }}
      />
    </Tabs>
  );
}
