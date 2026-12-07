import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS } from '@/constants/colors';

interface StepperProps {
  steps: string[];
  currentStep: number;
}

export default function Stepper({ steps, currentStep }: StepperProps) {
  return (
    <View style={styles.container}>
      {steps.map((step, index) => (
        <View key={index} style={styles.stepContainer}>
          <View
            style={[
              styles.stepCircle,
              index < currentStep && styles.completedStep,
              index === currentStep && styles.currentStep,
            ]}
          >
            {index < currentStep ? (
              <Text style={styles.stepText}>✓</Text>
            ) : (
              <Text style={styles.stepText}>{index + 1}</Text>
            )}
          </View>
          <Text style={styles.stepLabel}>{step}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  stepContainer: {
    alignItems: 'center',
    flex: 1,
  },
  stepCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: COLORS.border,
    justifyContent: 'center',
    alignItems: 'center',
  },
  completedStep: {
    backgroundColor: COLORS.success,
  },
  currentStep: {
    backgroundColor: COLORS.primaryBlue,
  },
  stepText: {
    color: COLORS.white,
    fontWeight: 'bold',
  },
  stepLabel: {
    marginTop: 4,
    fontSize: 12,
    color: COLORS.secondaryText,
    textAlign: 'center',
  },
});