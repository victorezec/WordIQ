import React, { useState, useCallback } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, FlatList } from 'react-native';
import { useRouter, useFocusEffect } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';

const LEVELS = Array.from({ length: 100 }, (_, i) => i + 1);

export default function LevelSelection() {
  const router = useRouter();
  const [isNavigating, setIsNavigating] = useState(false);
 
  useFocusEffect(
    useCallback(() => {
      setIsNavigating(false);
    }, [])
  );

  const handleLevelPress = (level: number) => {
    if (isNavigating) return; 
    setIsNavigating(true);
    router.push(`./game/${level}`);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Select Level</Text>
      <FlatList
        data={LEVELS}
        keyExtractor={(item) => item.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.levelButton} onPress={() => handleLevelPress(item)}>
            <Text style={styles.levelText}>Level {item}</Text>
            <MaterialIcons name="arrow-forward-ios" size={24} color="#fff" />
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#1c1f26' },
  title: { fontSize: 28, fontWeight: 'bold', textAlign: 'center', marginVertical: 20, color: '#fff' },
  levelsContainer: { paddingBottom: 20 },
  levelButton: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    padding: 15,
    marginVertical: 5,
    borderRadius: 8,
    backgroundColor: '#2a2d38',
  },
  levelText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
});