/* eslint-disable react-native/no-inline-styles */
import React, { useState } from 'react';
import {
    View,
    StyleSheet,
    ScrollView,
    Image,
    Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../constant/Colors';
import AppText from '../components/AppText';
import SearchBar from '../components/SearchBar';
import CategoryPicker from '../components/CategoryPicker';
import CoffeeCard from '../components/CoffeeCard';
import { COFFEE_LIST, CATEGORIES } from '../constant/Data';
import { ChevronDown } from 'lucide-react-native';
import ScreenLayout from '../components/ScreenLayout';

const { width, height } = Dimensions.get('window');

const HomeScreen = ({ navigation }: any) => {
    const [activeCategory, setActiveCategory] = useState('All Coffee');
    const [search, setSearch] = useState('');

    return (
        <View style={styles.container}>
            <View style={styles.darkBackground} />

            <SafeAreaView style={{ flex: 1 }}>
                <ScreenLayout  navigation={navigation} activeTab="Home">
                <View>
                    <View style={styles.headerContent}>
                        <AppText color="#B7B7B7" size="xs">
                            Location
                        </AppText>

                        <View style={styles.locationRow}>
                            <AppText color={Colors.white} variant="semiBold" size="sm">
                                Bilzen, Tanjungbalai
                            </AppText>
                            <ChevronDown size={16} color={Colors.white} />
                        </View>

                        <View style={{ marginTop: 20 }}>
                            <SearchBar value={search} onChangeText={setSearch} />
                        </View>
                    </View>

                    <View style={styles.bannerWrapper}>
                        <Image
                            source={require('../assets/images/banner.png')}
                            style={styles.bannerImage}
                        />

                        <View style={styles.bannerOverlay}>
                            <View style={styles.promoBadge}>
                                <AppText color="#fff" size="xs" variant="semiBold">
                                    Promo
                                </AppText>
                            </View>

                            <View style={[styles.textHighlightWrapper, { marginBottom: 10 }]}>
                                <AppText variant="semiBold" size="xxxl" color="#fff" style={{ lineHeight: 40, top: -15 }}>
                                    Buy one get
                                </AppText>
                            </View>

                            <View style={[styles.textHighlightWrapper, { marginBottom: 0 }]}>
                                <AppText variant="semiBold" size="xxxl" color="#fff" style={{ lineHeight: 40, top: -12 }}>
                                    one FREE
                                </AppText>
                            </View>
                        </View>
                    </View>

                    <CategoryPicker
                        categories={CATEGORIES}
                        activeCategory={activeCategory}
                        onCategoryChange={setActiveCategory}
                    />
                </View>

                <ScrollView showsVerticalScrollIndicator={false}>
                    <View style={styles.gridContainer}>
                        {COFFEE_LIST.map(item => (
                            <CoffeeCard
                                key={item.id}
                                image={item.image}
                                title={item.name}
                                subTitle={item.type}
                                price={item.price}
                                rating={item.rating}
                                onPress={() =>
                                    navigation.navigate('Detail', { coffee: item })
                                }
                            />
                        ))}
                    </View>
                </ScrollView>
                </ScreenLayout>
            </SafeAreaView>
        </View>
    );
};

export default HomeScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F9F9F9',
        width: width,
    },

    darkBackground: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: height * 0.35,
        backgroundColor: '#131313',
    },

    headerContent: {
        paddingHorizontal: 24,
        paddingTop: 15,
        paddingBottom: 20,
    },

    locationRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 4,
        gap: 4,
    },

    bannerWrapper: {
        marginHorizontal: 20,
        marginTop: -20,
        borderRadius: 18,
        overflow: 'hidden',
        height: 180,
        elevation: 6,
        zIndex: 10,
    },

    bannerImage: {
        width: "100%",
        height: "100%",
        resizeMode: 'cover',
    },

    bannerOverlay: {
        position: 'absolute',
        left: 20,
        top: 15,
    },

    promoBadge: {
        backgroundColor: Colors.error,
        paddingHorizontal: 10,
        paddingVertical: 6,
        borderRadius: 6,
        alignSelf: 'flex-start',
        marginBottom: 32,
    },

    textHighlightWrapper: {
        backgroundColor: '#000',
        alignSelf: 'flex-start',
        paddingHorizontal: 5,
        marginBottom: 6,
        height: 38,
    },

    gridContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        paddingHorizontal: 24,
        paddingTop: 10,
        paddingBottom: 40,
    },
});