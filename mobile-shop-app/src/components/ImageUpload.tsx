import React, { useState } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, ActivityIndicator, Alert } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import * as ImageManipulator from 'expo-image-manipulator';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '@/constants/colors';

interface ImageUploadProps {
  label: string;
  required?: boolean;
  maxImages?: number;
  allowCamera?: boolean;
  allowGallery?: boolean;
  images: string[];
  onImagesChange: (images: string[]) => void;
}

export default function ImageUpload({
  label,
  required = false,
  maxImages = 1,
  allowCamera = true,
  allowGallery = true,
  images,
  onImagesChange,
}: ImageUploadProps) {
  const [loading, setLoading] = useState(false);

  const handlePickImage = async (source: 'camera' | 'gallery') => {
    try {
      let result: ImagePicker.ImagePickerResult;

      if (source === 'camera') {
        result = await ImagePicker.launchCameraAsync({
          mediaTypes: ImagePicker.MediaTypeOptions.Images,
          allowsEditing: true,
          quality: 0.8,
        });
      } else {
        result = await ImagePicker.launchImageLibraryAsync({
          mediaTypes: ImagePicker.MediaTypeOptions.Images,
          allowsEditing: true,
          quality: 0.8,
        });
      }

      if (!result.canceled) {
        setLoading(true);

        // Resize and compress the image
        const manipulatedImage = await ImageManipulator.manipulateAsync(
          result.assets[0].uri,
          [{ resize: { width: 800 } }],
          { compress: 0.8, format: ImageManipulator.SaveFormat.JPEG }
        );

        onImagesChange([...images, manipulatedImage.uri]);
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to pick an image. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleRemoveImage = (uri: string) => {
    onImagesChange(images.filter((image) => image !== uri));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>
        {label} {required && <Text style={styles.required}>*</Text>}
      </Text>
      <View style={styles.imageContainer}>
        {images.map((uri, index) => (
          <View key={index} style={styles.imageWrapper}>
            <Image source={{ uri }} style={styles.image} />
            <TouchableOpacity style={styles.removeButton} onPress={() => handleRemoveImage(uri)}>
              <Ionicons name="close-circle" size={20} color={COLORS.error} />
            </TouchableOpacity>
          </View>
        ))}
        {images.length < maxImages && (
          <View style={styles.actionButtons}>
            {allowCamera && (
              <TouchableOpacity style={styles.actionButton} onPress={() => handlePickImage('camera')}>
                <Ionicons name="camera" size={24} color={COLORS.primaryBlue} />
              </TouchableOpacity>
            )}
            {allowGallery && (
              <TouchableOpacity style={styles.actionButton} onPress={() => handlePickImage('gallery')}>
                <Ionicons name="image" size={24} color={COLORS.primaryBlue} />
              </TouchableOpacity>
            )}
          </View>
        )}
      </View>
      {loading && <ActivityIndicator size="small" color={COLORS.primaryBlue} />}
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
    marginBottom: 8,
  },
  required: {
    color: COLORS.error,
  },
  imageContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
  },
  imageWrapper: {
    position: 'relative',
    marginRight: 8,
    marginBottom: 8,
  },
  image: {
    width: 80,
    height: 80,
    borderRadius: 8,
  },
  removeButton: {
    position: 'absolute',
    top: -5,
    right: -5,
  },
  actionButtons: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionButton: {
    width: 80,
    height: 80,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: COLORS.border,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
});