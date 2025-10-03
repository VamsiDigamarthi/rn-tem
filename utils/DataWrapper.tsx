import React, { FC, ReactNode } from "react";
import { View, Text, ScrollView } from "react-native";

interface DataWrapperProps {
  loading?: boolean;
  error?: string | null;
  data?: any[];
  children: ReactNode;
}

const DataWrapper: FC<DataWrapperProps> = ({
  loading,
  error,
  data,
  children,
}) => {
  if (loading) {
    return (
      <View className="flex-1 items-center justify-center">
        <Text className="text-gray-500 text-sm">Loading...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View className="flex-1 items-center justify-center">
        <Text className="text-red-500 text-sm">{error}</Text>
      </View>
    );
  }

  if (Array.isArray(data) && data.length === 0) {
    return (
      <View className="flex-1 items-center justify-center">
        <Text className="text-gray-400 text-sm">No data found</Text>
      </View>
    );
  }

  return <ScrollView className="flex-1">{children}</ScrollView>;
};

export default DataWrapper;
