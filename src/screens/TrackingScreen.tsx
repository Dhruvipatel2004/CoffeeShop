/* eslint-disable react-native/no-inline-styles */
import React from 'react';
import {
    View,
    StyleSheet,
    TouchableOpacity,
    Image,
    Dimensions,
} from 'react-native';
import MapView, { Marker, Polyline } from 'react-native-maps';
import { Colors } from '../constant/Colors';
import AppText from '../components/AppText';
import { ChevronLeft, Phone, Target } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');

const TrackingScreen = ({ navigation }: any) => {
    const coffeeShopCoord = { latitude: -6.223, longitude: 106.812 };
    const courierCoord = { latitude: -6.225, longitude: 106.814 };
    const destinationCoord = { latitude: -6.228, longitude: 106.816 };

    return (
        <SafeAreaView style={styles.container}>
            <MapView
                style={styles.map}
                initialRegion={{
                    latitude: -6.225,
                    longitude: 106.814,
                    latitudeDelta: 0.01,
                    longitudeDelta: 0.01,
                }}
            >
                <Marker coordinate={coffeeShopCoord} title="Coffee Shop" />
                <Marker coordinate={destinationCoord} title="Your Location" />
                <Polyline
                    coordinates={[coffeeShopCoord, courierCoord, destinationCoord]}
                    strokeColor={Colors.primary}
                    strokeWidth={4}
                />
            </MapView>

            <SafeAreaView style={styles.overlay}>
                <View style={styles.header}>
                    <TouchableOpacity style={styles.circleBtn} onPress={() => navigation.goBack()}>
                        <ChevronLeft size={24} color={Colors.dark} />
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.circleBtn}>
                        <Target size={24} color={Colors.dark} />
                    </TouchableOpacity>
                </View>

                <View style={styles.footer}>
                    <View style={styles.handle} />

                    <AppText variant="bold" size="lg" style={styles.timeTitle}>
                        10 minutes left
                    </AppText>
                    <View style={styles.locationRow}>
                        <AppText color={Colors.grey} size="xs">
                            Delivery to
                        </AppText>
                        <AppText variant="bold" size="xs"> Jl. Kpg Sutoyo</AppText>
                    </View>

                    <View style={styles.progressContainer}>
                        <View style={[styles.progressBar, { backgroundColor: '#36C07E' }]} />
                        <View style={[styles.progressBar, { backgroundColor: '#36C07E' }]} />
                        <View style={[styles.progressBar, { backgroundColor: '#36C07E' }]} />
                        <View style={[styles.progressBar, { backgroundColor: '#DFDFDF' }]} />
                    </View>

                    <View style={styles.statusBox}>
                        <View style={styles.iconContainer}>
                            <Image source={{ uri: 'https://cdn-icons-png.flaticon.com/512/2972/2972185.png' }} style={styles.statusIcon} />
                        </View>
                        <View style={{ flex: 1, marginLeft: 16 }}>
                            <AppText variant="bold">Delivered your order</AppText>
                            <AppText color={Colors.grey} size="xs" style={{ marginTop: 4 }}>
                                We will deliver your goods to you in the shortes possible time.
                            </AppText>
                        </View>
                    </View>

                    <View style={styles.courierRow}>
                        <Image
                            source={{ uri: 'https://i.pravatar.cc/150?u=a042581f4e29026704d' }}
                            style={styles.courierPic}
                        />
                        <View style={{ flex: 1, marginLeft: 12 }}>
                            <AppText variant="bold">Brooklyn Simmons</AppText>
                            <AppText color={Colors.grey} size="xs">Personal Courier</AppText>
                        </View>
                        <TouchableOpacity style={styles.phoneBtn}>
                            <Phone size={20} color={Colors.grey} />
                        </TouchableOpacity>
                    </View>
                </View>
            </SafeAreaView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        width: width,
    },
    map: {
        ...StyleSheet.absoluteFillObject,
    },
    overlay: {
        flex: 1,
        justifyContent: 'space-between',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: 24,
        paddingTop: 16,
    },
    circleBtn: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: Colors.white,
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 4,
    },
    footer: {
        backgroundColor: Colors.white,
        borderTopLeftRadius: 32,
        borderTopRightRadius: 32,
        paddingHorizontal: 24,
        paddingTop: 12,
        paddingBottom: 40,
    },
    handle: {
        width: 44,
        height: 5,
        backgroundColor: '#EAEAEA',
        borderRadius: 3,
        alignSelf: 'center',
        marginBottom: 20,
    },
    timeTitle: {
        textAlign: 'center',
    },
    locationRow: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginTop: 8,
    },
    progressContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 20,
    },
    progressBar: {
        height: 4,
        width: '23%',
        borderRadius: 2,
    },
    statusBox: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#EAEAEA',
        borderRadius: 16,
        padding: 16,
        marginTop: 24,
    },
    iconContainer: {
        width: 62,
        height: 62,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#EAEAEA',
        alignItems: 'center',
        justifyContent: 'center',
    },
    statusIcon: {
        width: 32,
        height: 32,
    },
    courierRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 24,
    },
    courierPic: {
        width: 54,
        height: 54,
        borderRadius: 12,
    },
    phoneBtn: {
        width: 54,
        height: 54,
        borderRadius: 14,
        borderWidth: 1,
        borderColor: '#EAEAEA',
        alignItems: 'center',
        justifyContent: 'center',
    },
});

export default TrackingScreen;
