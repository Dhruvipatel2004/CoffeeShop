import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { Home, Heart, ShoppingBag, Bell } from 'lucide-react-native';
import { Colors } from '../constant/Colors';

interface Props {
  navigation: any;
  activeTab?: string;
}

const TabItem = ({ 
  icon: Icon, 
  isActive, 
  onPress 
}: { 
  icon: any, 
  tabName: string, 
  isActive: boolean, 
  onPress: () => void 
}) => {
  return (
    <TouchableOpacity 
      style={styles.tabItem} 
      onPress={onPress}
    >
      <Icon
        size={24}
        color={isActive ? Colors.primary : '#8D8D8D'} 
      />
      {isActive && <View style={styles.activeIndicator} />}
    </TouchableOpacity>
  );
};

const BottomTabBar: React.FC<Props> = ({ navigation, activeTab = 'Home' }) => {
  return (
    <View style={styles.container}>
      <TabItem 
        icon={Home} 
        tabName="Home" 
        isActive={activeTab === 'Home'} 
        onPress={() => navigation.navigate('Home')}
      />
      <TabItem 
        icon={Heart} 
        tabName="Favorites" 
        isActive={activeTab === 'Favorites'} 
        onPress={() => navigation.navigate('Favorites')}
      />
      <TabItem 
        icon={ShoppingBag} 
        tabName="Cart" 
        isActive={activeTab === 'Cart'} 
        onPress={() => navigation.navigate('Cart')}
      />
      <TabItem 
        icon={Bell} 
        tabName="Notifications" 
        isActive={activeTab === 'Notifications'} 
        onPress={() => navigation.navigate('Notifications')}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 75,
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    elevation: 20,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 15,
    shadowOffset: { width: 0, height: -5 },
    paddingBottom: 10,
  },
  tabItem: {
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
    width: 80,
  },
  activeIndicator: {
    position: 'absolute',
    bottom: 12,
    width: 20,
    height: 5,
    backgroundColor: '#C67C4E', 
    borderRadius: 10,
  },
});

export default BottomTabBar;