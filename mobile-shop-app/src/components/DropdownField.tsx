import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity } from 'react-native';
import { Picker } from '@react-native-picker/picker'; // Use Picker for dropdown
import { COLORS } from '@/constants/colors';

interface DropdownFieldProps {
  label: string;
  options: string[];
  value: string;
  onValueChange: (value: string) => void;
  required?: boolean;
  placeholder?: string;
}

export default function DropdownField({
  label,
  options,
  value,
  onValueChange,
  required,
  placeholder = 'Select an option',
}: DropdownFieldProps) {
  const [showOtherInput, setShowOtherInput] = useState(false);

  const handleValueChange = (selectedValue: string) => {
    // if (selectedValue === 'Other') {
    //   setShowOtherInput(true);
    // //   onValueChange('Other'); // Clear the value for custom input
    // } else {
    //   setShowOtherInput(false);
    // //   onValueChange(selectedValue);
    // }
    onValueChange(selectedValue);

  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>
        {label} {required && <Text style={styles.required}>*</Text>}
      </Text>
      <View style={styles.pickerContainer}>
        <Picker
          selectedValue={value}
          onValueChange={handleValueChange}
          style={styles.picker}
        >
          <Picker.Item label={placeholder} value="" />
          {options.map((option, index) => (
            <Picker.Item key={index} label={option} value={option} />
          ))}
          {/* <Picker.Item label="Other" value="Other" /> */}
        </Picker>
      </View>
      {/* {showOtherInput && (
        <TextInput
          style={styles.input}
          placeholder="Enter other value"
          placeholderTextColor={COLORS.placeholder}
          value={value}
          onChangeText={onValueChange}
        />
      )} */}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    color: COLORS.primaryText,
    marginBottom: 4,
  },
  required: {
    color: COLORS.error,
  },
  pickerContainer: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 8,
    backgroundColor: COLORS.white,
  },
  picker: {
    height: 48,
    color: COLORS.primaryText,
  },
  input: {
    height: 48,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 8,
    paddingHorizontal: 12,
    backgroundColor: COLORS.white,
    color: COLORS.primaryText,
    marginTop: 8,
  },
});