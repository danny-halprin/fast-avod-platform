import React from 'react';
import { View, FlatList, Text } from 'react-native';

const HomeScreen = () => {
  return (
    <View>
      <Text>FAST Channels</Text>
      <FlatList
        data={/* Array of FAST channels */}
        renderItem={({ item }) => (
          // Channel Component
        )}
        keyExtractor={(item) => item.id}
      />
      <Text>AVOD Content</Text>
      <FlatList
        data={/* Array of AVOD content */}
        renderItem={({ item }) => (
          // Content Card Component
        )}
        keyExtractor={(item) => item.id}
      />
    </View>
  );
};

export default HomeScreen;