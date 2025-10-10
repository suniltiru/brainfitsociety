// Mental Thermometer Screen - Dutch Design Implementation
import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Animated,
  Dimensions,
  Alert,
  SafeAreaView,
  Modal,
} from 'react-native';
import { Button, Card } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState } from '../../store/store';
import { useAppTheme } from '../../theme';
import { MinimalHeader } from '../../components/layout';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

// Mental Thermometer levels based on Dutch design reference with correct colors
const MENTAL_THERMOMETER_LEVELS = [
  {
    id: 1,
    step: 1,
    color: '#43988E', // Brand teal (bottom - best)
    bgColor: '#F0FDF4',
    title: 'Optimaal Niveau',
    description: 'Je kunt alles aan, dingen gaan je makkelijk af, je kunt de hele wereld aan.',
    advice: 'Prima houden zo.',
    percentage: 100,
  },
  {
    id: 2,
    step: 2,
    color: '#79C29C', // Light teal-green
    bgColor: '#F7FEE7',
    title: 'Goede Veerkracht',
    description: 'Je zit er weleens doorheen maar je herstelt snel zowel fysiek als mentaal.',
    advice: 'Normale gang van zaken.',
    percentage: 85,
  },
  {
    id: 3,
    step: 3,
    color: '#BDD99E', // Light green-yellow
    bgColor: '#FEFCE8',
    title: 'Langzamer Herstel',
    description: 'Je zit er weleens doorheen, het herstel duurt langer, mogelijk gepaard met negatieve gedachten.',
    advice: 'Ga bij jezelf te rade, waar komt het vandaan? Wat kun je veranderen?',
    percentage: 65,
  },
  {
    id: 4,
    step: 4,
    color: '#EAB308', // Yellow
    bgColor: '#FFF7ED',
    title: 'Verhoogde Gevoeligheid',
    description: 'Je kunt moeilijk licht verdragen, last met concentreren. Alles komt meer binnen bij je. Je bent sneller geëmotioneerd.',
    advice: 'Oppassen, je mentale filter is aan het verdwijnen, neem op tijd rust en ontspan, ga het bespreken, stel grenzen.',
    percentage: 45,
  },
  {
    id: 5,
    step: 5,
    color: '#F97316', // Orange
    bgColor: '#FEF2F2',
    title: 'Reservebatterij (40% regel)',
    description: 'Je functioneert alleen nog op basis van jouw reservebatterij, je kan meer dan jezelf weet alleen nu loop je continu op jouw adrenaline.',
    advice: 'Dit kan eventjes, niet te lang. Wanneer je niets verandert gaat jouw herstel langer duren.',
    percentage: 25,
  },
  {
    id: 6,
    step: 6,
    color: '#DC2626', // Red (top - worst)
    bgColor: '#FEE2E2',
    title: 'Stop! Signaal',
    description: 'Stop! Zeggen lichaam en geest. Welkom je bent tot het uiterste gegaan. Te lang doorgegaan en jouw lichaam en geest zeggen: Stop!',
    advice: 'Eerst dien je de reservebatterij op te laden, alvorens jouw gewone batterij. Wanneer je de reservebatterij oplaad is slaap belangrijker dan bewegen.',
    percentage: 5,
  },
];

// Traditional Thermometer Component (matching reference design exactly)
const DutchThermometer: React.FC<{
  selectedLevel: number;
  onLevelChange: (level: number) => void;
  animatedValue: Animated.Value;
}> = ({ selectedLevel, onLevelChange, animatedValue }) => {
  const currentLevel = MENTAL_THERMOMETER_LEVELS.find(level => level.id === selectedLevel) || MENTAL_THERMOMETER_LEVELS[2];
  
  return (
    <View style={styles.thermometerContainer}>
      {/* Main thermometer structure */}
      <View style={styles.thermometerMain}>
        {/* Glass tube */}
        <View style={styles.thermometerTube}>
          {/* White inner space for mercury */}
          <View style={styles.mercuryContainer}>
            {/* Multi-colored mercury segments - progressive fill */}
            {MENTAL_THERMOMETER_LEVELS.map((level, index) => {
              const segmentHeight = 100 / MENTAL_THERMOMETER_LEVELS.length; // Each segment is equal height
              const segmentBottom = index * segmentHeight;
              const shouldShow = level.id <= selectedLevel; // Only show segments up to selected level
              
              return (
                <Animated.View
                  key={level.id}
                  style={[
                    styles.mercurySegment,
                    {
                      height: `${segmentHeight}%`,
                      bottom: `${segmentBottom}%`,
                      backgroundColor: level.color,
                      opacity: shouldShow ? animatedValue.interpolate({
                        inputRange: [0, 100],
                        outputRange: [0, 1],
                        extrapolate: 'clamp',
                      }) : 0,
                    }
                  ]}
                />
              );
            })}
          </View>
        </View>
        
        {/* Thermometer bulb - always green with proper spacing */}
        <View style={[styles.thermometerBulb, { backgroundColor: '#E5F2F0' }]}>
          {/* Inner mercury bulb with spacing */}
          <View style={[styles.bulbMercury, { backgroundColor: '#43988E' }]} />
        </View>
      </View>

      {/* Level indicators positioned alongside the thermometer */}
      <View style={styles.levelsContainer}>
        {MENTAL_THERMOMETER_LEVELS.slice().reverse().map((level, index) => {
          // Position from top (6) to bottom (1)
          const isSelected = selectedLevel === level.id;
          
          return (
            <View key={level.id} style={styles.levelRow}>
              {/* Scale line */}
              <View style={[styles.scaleLine, { backgroundColor: level.color }]} />
              
              {/* Level button */}
              <TouchableOpacity
                style={styles.levelButton}
                onPress={() => onLevelChange(level.id)}
                activeOpacity={0.7}
              >
                <View style={[
                  styles.levelCircle,
                  {
                    backgroundColor: isSelected ? level.color : '#FFFFFF',
                    borderColor: level.color,
                    transform: [{ scale: isSelected ? 1.1 : 1 }],
                  }
                ]}>
                  <Text style={[
                    styles.levelNumber,
                    { color: isSelected ? '#FFFFFF' : level.color }
                  ]}>
                    {level.step}
                  </Text>
                </View>
                
                <Text style={[
                  styles.levelTitle,
                  { 
                    color: isSelected ? level.color : '#43988E',
                    fontWeight: isSelected ? '700' : '500',
                  }
                ]}>
                  {level.title}
                </Text>
              </TouchableOpacity>
            </View>
          );
        })}
      </View>
    </View>
  );
};

// Information Modal Component
const InfoModal: React.FC<{
  visible: boolean;
  onClose: () => void;
}> = ({ visible, onClose }) => {
  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={true}
      onRequestClose={onClose}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Achtergrond verhaal van de Mental Thermometer</Text>
            <TouchableOpacity onPress={onClose} style={styles.closeButton}>
              <MaterialCommunityIcons name="close" size={24} color="#43988E" />
            </TouchableOpacity>
          </View>
          
          <ScrollView style={styles.modalBody}>
            <Text style={styles.modalText}>
              Ik heb gemerkt dat tijdens mijn periode van mantelzorger, verschillende signalen van mijn lichaam heb gekregen, waar ik niet naar geluisterd heb en dat ik maar door en door ben gegaan totdat ik er letterlijk bij neer viel in de zin dat ik mijn bed niet meer uitkwam, ik kon alleen nog maar slapen, slapen en slapen. (mantelzorger burn-out).
            </Text>
            
            <Text style={styles.modalText}>
              Mijn reservebatterij was ook op en dan helpt alleen slapen nog. In gesprekken met mensen die een soortgelijke situatie hebben meegemaakt, blijkt dat ze meer slapen dan gemiddeld, dit komt dat het lichaam zich moet herstellen, de natuur doet zijn werk. Bij het opladen van de reservebatterij is slapen belangrijker dan bewegen.
            </Text>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
};

const MentalThermometerScreen = () => {
  const { colors, spacing, typography, shadows } = useAppTheme();
  const insets = useSafeAreaInsets();
  const dispatch = useDispatch();
  const user = useSelector((state: RootState) => state.user);
  
  const [selectedLevel, setSelectedLevel] = useState(3);
  const [saving, setSaving] = useState(false);
  const [showInfo, setShowInfo] = useState(false);
  
  // Animation values
  const mercuryAnimation = useRef(new Animated.Value(65)).current;
  const fadeInAnimation = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Animate mercury level when selection changes
    // For stacking effect, animate to 100% so all segments up to selected level show
    Animated.spring(mercuryAnimation, {
      toValue: 100,
      tension: 80,
      friction: 8,
      useNativeDriver: false,
    }).start();
  }, [selectedLevel]);

  useEffect(() => {
    // Fade in animation on mount
    Animated.timing(fadeInAnimation, {
      toValue: 1,
      duration: 600,
      useNativeDriver: true,
    }).start();
  }, []);

  const handleSave = async () => {
    setSaving(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      Alert.alert(
        'Opgeslagen! 💚',
        'Je mentale thermometer stand is vastgelegd. Zorg goed voor jezelf!',
        [{ text: 'Dank je', style: 'default' }]
      );
    } catch (error) {
      Alert.alert('Fout', 'Kon niet opslaan. Probeer het opnieuw.');
    }
    setSaving(false);
  };

  const currentLevel = MENTAL_THERMOMETER_LEVELS.find(level => level.id === selectedLevel) || MENTAL_THERMOMETER_LEVELS[2];

  return (
    <SafeAreaView style={styles.container}>
      <MinimalHeader 
        variant="overlay"
        showLogo={false}
        showTitle={false}
      />
      
      <Animated.View style={[styles.content, { opacity: fadeInAnimation }]}>
        <ScrollView 
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[styles.scrollContent, { paddingTop: insets.top + 80 }]}
        >
          {/* Header Section */}
          <View style={styles.header}>
            <View style={styles.headerContent}>
              <View style={styles.titleRow}>
                <Text style={styles.headerTitle}>Mental Thermometer</Text>
                <TouchableOpacity 
                  onPress={() => setShowInfo(true)}
                  style={styles.infoButton}
                >
                  <MaterialCommunityIcons name="help-circle-outline" size={24} color="#FFFFFF" />
                </TouchableOpacity>
              </View>
              <Text style={styles.headerSubtitle}>
                Klik op de kleur voor extra uitleg
              </Text>
            </View>
          </View>

          {/* Clean Thermometer Section */}
          <View style={styles.thermometerSection}>
            <DutchThermometer 
              selectedLevel={selectedLevel}
              onLevelChange={setSelectedLevel}
              animatedValue={mercuryAnimation}
            />
          </View>

          {/* Current Selection Display */}
          <Card style={[styles.selectionCard, { backgroundColor: currentLevel.bgColor }]}>
            <Card.Content>
              <View style={styles.selectionHeader}>
                <View style={[styles.stepIndicator, { backgroundColor: currentLevel.color }]}>
                  <Text style={styles.stepNumber}>{currentLevel.step}</Text>
                </View>
                <View style={styles.selectionText}>
                  <Text style={[styles.selectionTitle, { color: currentLevel.color }]}>
                    {currentLevel.title}
                  </Text>
                </View>
              </View>
              
              <Text style={styles.selectionDescription}>
                {currentLevel.description}
              </Text>
              
              <View style={[styles.adviceContainer, { borderLeftColor: currentLevel.color }]}>
                <MaterialCommunityIcons 
                  name="lightbulb-on" 
                  size={20} 
                  color={currentLevel.color} 
                />
                <Text style={styles.adviceText}>{currentLevel.advice}</Text>
              </View>
            </Card.Content>
          </Card>

          {/* Action Buttons */}
          <View style={styles.actionSection}>
            <Button
              mode="contained"
              onPress={handleSave}
              loading={saving}
              disabled={saving}
              style={[styles.saveButton, { backgroundColor: currentLevel.color }]}
              contentStyle={styles.saveButtonContent}
              labelStyle={styles.saveButtonLabel}
              icon="heart"
            >
              {saving ? 'Opslaan...' : 'Sla mijn stand op'}
            </Button>

            <View style={styles.secondaryActions}>
              <TouchableOpacity style={styles.secondaryButton}>
                <MaterialCommunityIcons name="chart-timeline-variant" size={24} color="#43988E" />
                <Text style={[styles.secondaryButtonText, { color: '#43988E' }]}>Bekijk Geschiedenis</Text>
              </TouchableOpacity>
              
              <TouchableOpacity style={styles.secondaryButton}>
                <MaterialCommunityIcons name="meditation" size={24} color="#43988E" />
                <Text style={[styles.secondaryButtonText, { color: '#43988E' }]}>Hulp & Tips</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Emergency Support */}
          {selectedLevel >= 5 && (
            <Card style={styles.emergencyCard}>
              <Card.Content>
                <View style={styles.emergencyHeader}>
                  <MaterialCommunityIcons name="phone-alert" size={24} color="#DC2626" />
                  <Text style={styles.emergencyTitle}>Hulp Nodig?</Text>
                </View>
                <Text style={styles.emergencyText}>
                  Als je in crisis bent, neem dan direct contact op voor hulp:
                </Text>
                <TouchableOpacity style={styles.emergencyButton}>
                  <Text style={styles.emergencyButtonText}>Crisis Hulplijn: 113</Text>
                </TouchableOpacity>
              </Card.Content>
            </Card>
          )}
        </ScrollView>
      </Animated.View>

      <InfoModal visible={showInfo} onClose={() => setShowInfo(false)} />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  content: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },

  // Header
  header: {
    marginBottom: 32,
  },
  headerContent: {
    backgroundColor: '#43988E',
    padding: 20,
    borderRadius: 16,
    alignItems: 'center',
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#FFFFFF',
    marginRight: 12,
  },
  infoButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 20,
    padding: 4,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#CCFBF1',
    textAlign: 'center',
  },

  // Thermometer - Matching Reference Design Exactly
  thermometerSection: {
    alignItems: 'center',
    marginBottom: 32,
    paddingVertical: 20,
  },
  thermometerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    paddingHorizontal: 20,
  },
  thermometerMain: {
    alignItems: 'center',
    marginRight: 40,
  },
  thermometerTube: {
    width: 24,
    height: 250,
    backgroundColor: '#E5F2F0',
    borderWidth: 4,
    borderColor: '#43988E',
    borderRadius: 12,
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
    overflow: 'hidden',
    position: 'relative',
    marginBottom: -8, // Overlap with bulb to remove white space
  },
  
  // Inner mercury container with white space from border
  mercuryContainer: {
    flex: 1,
    margin: 5, // Increased white space between mercury and border
    borderRadius: 8,
    overflow: 'hidden',
    backgroundColor: 'transparent',
  },
  mercuryFill: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    borderRadius: 6,
  },
  
  // Individual mercury segments for multi-color effect
  mercurySegment: {
    position: 'absolute',
    left: 0,
    right: 0,
    borderRadius: 0, // No border radius to avoid gaps
    transformOrigin: 'bottom',
  },
  thermometerBulb: {
    width: 56,
    height: 56,
    borderRadius: 28,
    borderWidth: 4,
    borderColor: '#43988E',
    // Add inner space like the tube
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
  },
  
  // Inner mercury in the bulb with spacing
  bulbMercury: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  levelsContainer: {
    flex: 1,
    justifyContent: 'space-between',
    height: 250,
    paddingVertical: 10,
  },
  levelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 8,
  },
  scaleLine: {
    width: 24,
    height: 3,
    backgroundColor: '#43988E',
    marginRight: 12,
  },
  levelButton: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  levelCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    marginRight: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  levelNumber: {
    fontSize: 14,
    fontWeight: '700',
  },
  levelTitle: {
    fontSize: 14,
    fontWeight: '500',
    flex: 1,
  },

  // Selection Card
  selectionCard: {
    marginBottom: 24,
    borderRadius: 16,
    elevation: 2,
  },
  selectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  stepIndicator: {
    width: 50,
    height: 50,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  stepNumber: {
    fontSize: 24,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  selectionText: {
    flex: 1,
  },
  selectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 4,
  },
  selectionDescription: {
    fontSize: 16,
    color: '#4B5563',
    lineHeight: 24,
    marginBottom: 16,
  },
  adviceContainer: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
    borderLeftWidth: 4,
    alignItems: 'flex-start',
  },
  adviceText: {
    flex: 1,
    fontSize: 14,
    color: '#4B5563',
    lineHeight: 20,
    marginLeft: 12,
  },

  // Actions
  actionSection: {
    marginBottom: 24,
  },
  saveButton: {
    borderRadius: 16,
    elevation: 4,
    marginBottom: 16,
  },
  saveButtonContent: {
    height: 56,
  },
  saveButtonLabel: {
    fontSize: 18,
    fontWeight: '600',
  },
  secondaryActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  secondaryButton: {
    flex: 1,
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    marginHorizontal: 6,
    elevation: 1,
  },
  secondaryButtonText: {
    fontSize: 12,
    fontWeight: '500',
    marginTop: 8,
    textAlign: 'center',
  },

  // Emergency
  emergencyCard: {
    backgroundColor: '#FEF2F2',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#FECACA',
  },
  emergencyHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  emergencyTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#DC2626',
    marginLeft: 8,
  },
  emergencyText: {
    fontSize: 14,
    color: '#7F1D1D',
    marginBottom: 16,
    lineHeight: 20,
  },
  emergencyButton: {
    backgroundColor: '#DC2626',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  emergencyButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },

  // Modal styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContent: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    maxHeight: '80%',
    width: '100%',
    elevation: 10,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#134E4A',
    flex: 1,
    marginRight: 10,
  },
  closeButton: {
    padding: 4,
  },
  modalBody: {
    padding: 20,
  },
  modalText: {
    fontSize: 16,
    lineHeight: 24,
    color: '#4B5563',
    marginBottom: 16,
  },
});

export default MentalThermometerScreen;