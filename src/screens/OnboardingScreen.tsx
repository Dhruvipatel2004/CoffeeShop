import React, { useEffect } from 'react';
import {
    View,
    StyleSheet,
    ImageBackground,
    StatusBar,
    Dimensions,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import AppText from '../components/AppText';
import AppButton from '../components/AppButton';
import { Colors } from '../constant/Colors';

const { width, height } = Dimensions.get('window');

const ONBOARDING_BG = require('../assets/images/onboarding.png');

const OnboardingScreen = ({ navigation }: any) => {
    useEffect(() => {
        navigation.preload('Home');
    })
    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />

            <ImageBackground source={ONBOARDING_BG} style={styles.background}>

                <LinearGradient
                    colors={[
                        'transparent',
                        'rgba(0,0,0,0.6)',
                        'rgba(0,0,0,0.9)',
                        '#000',
                    ]}
                    style={styles.gradient}
                >
                    <View style={styles.content}>
                        <AppText variant="semiBold" size="xxxl" color={Colors.white} style={styles.title}>
                            Fall in Love with{'\n'}Coffee in Blissful{'\n'}Delight!
                        </AppText>

                        <AppText variant='regular' size="sm" color={Colors.grey} style={styles.subtitle}>
                            Welcome to our cozy coffee corner, where every cup is a delightful for you.
                        </AppText>
                        <AppButton
                            title="Get Started"
                            variant="primary"
                            style={styles.button}
                            onPress={() => navigation.navigate('Home')}
                        />
                    </View>
                </LinearGradient>
            </ImageBackground>
        </View>
    );
};

export default OnboardingScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#000',
    },

    background: {
        flex: 1,
        justifyContent: 'flex-end',
        width: width,
        height: height * 0.65,      
    },
    gradient: {
        height: height * 0.45,
        justifyContent: 'flex-end',
        paddingHorizontal: 30,
        paddingBottom: 40,
    },

    content: {
        alignItems: 'center',
    },

    title: {
        textAlign: 'center',
        lineHeight: 42,
        letterSpacing: 0.5,
    },

    subtitle: {
        textAlign: 'center',
        marginTop: 12,
        lineHeight: 25,
        opacity: 0.8,
        letterSpacing: 0.02,
    },

    button: {
        backgroundColor: '#C67C4E',
        width: '100%',
        height: 62,
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 35,
    },
});