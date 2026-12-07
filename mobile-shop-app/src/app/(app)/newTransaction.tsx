import React, { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from "react-native";
import Stepper from "@/components/Stepper";
import FormField from "@/components/FormField";
import {
  transactionFormConfig,
  TransactionFormConfigProp,
} from "@/config/transactionFormConfig";
import { COLORS } from "@/constants/colors";
import DropdownField from "@/components/DropdownField";
import { IdProofTypes } from "@/constants/common";
import ImageUpload from '@/components/ImageUpload';

export default function NewTransaction() {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({});
  const steps = [
    "Customer Details",
    "Mobile Details",
    "Device Photos",
    "Verification",
    "Purchase",
    "Review",
  ];

  const handleNext = () => {
    setCurrentStep((prev) => prev + 1);
  };

  const handleBack = () => {
    setCurrentStep((prev) => prev - 1);
  };

  return (
    <View style={styles.container}>
      {/* Stepper */}
      <Stepper steps={steps} currentStep={currentStep} />

      {/* Scrollable Form Content */}
      <ScrollView style={styles.scrollContainer} contentContainerStyle={styles.scrollContent}>
        <View style={styles.formContainer}>
          {currentStep === 0 && (
            <>
              <FormField
                label={transactionFormConfig.customerDetails.customerName.label}
                value={formData.customerName || ""}
                onChangeText={(text) =>
                  setFormData({ ...formData, customerName: text })
                }
                required={
                  transactionFormConfig.customerDetails.customerName.required
                }
                inputType={
                  transactionFormConfig.customerDetails.customerName
                    .type as TransactionFormConfigProp["type"]
                }
              />
              <FormField
                label={transactionFormConfig.customerDetails.mobileNumber.label}
                value={formData.mobileNumber || ""}
                onChangeText={(text) =>
                  setFormData({ ...formData, mobileNumber: text })
                }
                required={
                  transactionFormConfig.customerDetails.mobileNumber.required
                }
                inputType={
                  transactionFormConfig.customerDetails.mobileNumber
                    .type as TransactionFormConfigProp["type"]
                }
              />
              <FormField
                label={transactionFormConfig.customerDetails.address.label}
                value={formData.address || ""}
                onChangeText={(text) =>
                  setFormData({ ...formData, address: text })
                }
                required={
                  transactionFormConfig.customerDetails.address.required
                }
                inputType={
                  transactionFormConfig.customerDetails.address
                    .type as TransactionFormConfigProp["type"]
                }
              />

              <DropdownField
                label={transactionFormConfig.customerDetails.idProofType.label}
                options={IdProofTypes}
                value={formData.idProofType || ""}
                onValueChange={(value) =>
                  setFormData({ ...formData, idProofType: value })
                }
                required={
                  transactionFormConfig.customerDetails.idProofType.required
                }
              />
              {formData.idProofType === "Other" && (
                <FormField
                  label="Other ID Proof Type"
                  value={formData.otherIdProofType || ""}
                  onChangeText={(text) =>
                    setFormData({ ...formData, otherIdProofType: text })
                  }
                  required={true}
                />
              )}

              <FormField
                label={transactionFormConfig.customerDetails.idProofNumber.label}
                value={formData.idProofNumber || ""}
                onChangeText={(text) =>
                  setFormData({ ...formData, idProofNumber: text })
                }
                required={
                  transactionFormConfig.customerDetails.idProofNumber.required
                }
                inputType={
                  transactionFormConfig.customerDetails.idProofNumber
                    .type as TransactionFormConfigProp["type"]
                }
              />

              <ImageUpload
                label="Customer Photo"
                required={true}
                images={formData.customerPhoto || []}
                onImagesChange={(images) =>
                  setFormData({ ...formData, customerPhoto: images })
                }
              />
              <ImageUpload
                label="ID Proof Front Photo"
                required={true}
                images={formData.idProofFront || []}
                onImagesChange={(images) =>
                  setFormData({ ...formData, idProofFront: images })
                }
              />
              <ImageUpload
                label="ID Proof Back Photo"
                required={false}
                images={formData.idProofBack || []}
                onImagesChange={(images) =>
                  setFormData({ ...formData, idProofBack: images })
                }
              />
            </>
          )}

          {/* Add other steps here */}
        </View>
      </ScrollView>

      {/* Navigation Buttons */}
      <View style={styles.buttonContainer}>
        {currentStep > 0 && (
          <TouchableOpacity onPress={handleBack} style={styles.backButton}>
            <Text style={styles.buttonText}>Back</Text>
          </TouchableOpacity>
        )}
        <TouchableOpacity onPress={handleNext} style={styles.nextButton}>
          <Text style={styles.buttonText}>Next</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.screenBackground,
    padding: 16,
  },
  scrollContainer: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 16,
  },
  formContainer: {
    marginTop: 16,
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 16,
  },
  backButton: {
    backgroundColor: COLORS.border,
    padding: 12,
    borderRadius: 8,
  },
  nextButton: {
    backgroundColor: COLORS.primaryBlue,
    padding: 12,
    borderRadius: 8,
  },
  buttonText: {
    color: COLORS.white,
    fontWeight: "600",
  },
});