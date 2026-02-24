import React from 'react';
import { View, StyleSheet } from 'react-native';
import BottomTabBar from './BottomTabBar';

const ScreenLayout = ({ children, navigation, activeTab }: any) => {
  return (
    <View style={styles.container}>
      <View style={styles.content}>{children}</View>
      <BottomTabBar navigation={navigation} activeTab={activeTab} />
    </View>
  );
};

export default ScreenLayout;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingBottom: 50, 
  },
});