import React, { useState } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, SafeAreaView, Dimensions } from 'react-native';
import { router } from 'expo-router';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

const { width } = Dimensions.get('window');

interface Slide {
  title: string;
  subtitle: string;
  image: string;
}

export default function OnboardingScreen() {
  const colorScheme = useColorScheme();
  const themeColors = Colors[colorScheme ?? 'light'];
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides: Slide[] = [
    {
      title: 'Elevate Your Style',
      subtitle: 'Discover the latest fashion trends curated just for you. Quality materials and elegant designs.',
      image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&auto=format&fit=crop&q=80'
    },
    {
      title: 'Premium Collections',
      subtitle: 'From everyday luxury casuals to high-end evening wear. Handpicked garments from global designers.',
      image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&auto=format&fit=crop&q=80'
    },
    {
      title: 'Seamless Experience',
      subtitle: 'Fast delivery, secure checkouts, and premium packaging right to your doorstep.',
      image: 'https://images.unsplash.com/photo-1492707892479-7bc8d5a4ee93?w=800&auto=format&fit=crop&q=80'
    }
  ];

  const handleNext = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    } else {
      router.replace('/(tabs)');
    }
  };

  const handleSkip = () => {
    router.replace('/(tabs)');
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: themeColors.background }]}>
      {/* Skip Button */}
      <TouchableOpacity onPress={handleSkip} style={styles.skipBtn}>
        <Text style={[styles.skipText, { color: themeColors.icon }]}>Skip</Text>
      </TouchableOpacity>

      {/* Main Image Slider */}
      <View style={styles.slideContainer}>
        <Image source={{ uri: slides[currentSlide].image }} style={styles.image} />
        
        <View style={styles.textContainer}>
          <Text style={[styles.title, { color: themeColors.text }]}>{slides[currentSlide].title}</Text>
          <Text style={[styles.subtitle, { color: themeColors.icon }]}>{slides[currentSlide].subtitle}</Text>
        </View>
      </View>

      {/* Bottom Controls */}
      <View style={styles.controlsRow}>
        {/* Indicators */}
        <View style={styles.indicators}>
          {slides.map((_, i) => (
            <View
              key={i}
              style={[
                styles.dot,
                { backgroundColor: i === currentSlide ? themeColors.tint : (colorScheme === 'dark' ? '#333' : '#E8E4DF') },
                i === currentSlide && { width: 24 }
              ]}
            />
          ))}
        </View>

        {/* Action Button */}
        <TouchableOpacity
          onPress={handleNext}
          style={[styles.nextBtn, { backgroundColor: themeColors.tint }]}
        >
          <Text style={styles.nextBtnText}>
            {currentSlide === slides.length - 1 ? 'Get Started' : 'Next'}
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  skipBtn: {
    position: 'absolute',
    top: 45,
    right: 20,
    zIndex: 10,
    padding: 8,
  },
  skipText: {
    fontSize: 14,
    fontWeight: '600',
  },
  slideContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width: width - 40,
    height: '50%',
    borderRadius: 24,
    resizeMode: 'cover',
  },
  textContainer: {
    paddingHorizontal: 30,
    marginTop: 35,
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: '900',
    textAlign: 'center',
    letterSpacing: 0.5,
  },
  subtitle: {
    fontSize: 13.5,
    textAlign: 'center',
    marginTop: 12,
    lineHeight: 22,
  },
  controlsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 30,
    paddingBottom: 40,
  },
  indicators: {
    flexDirection: 'row',
    gap: 6,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  nextBtn: {
    paddingHorizontal: 28,
    paddingVertical: 14,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
  },
  nextBtnText: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 13.5,
  },
});
