import React, { use, useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
} from "react-native";
import Stepper from "@/components/Stepper";
import FormField from "@/components/FormField";
import {
  transactionFormConfig,
  TransactionFormConfigProp,
} from "@/config/transactionFormConfig";
import { COLORS } from "@/constants/colors";
import DropdownField from "@/components/DropdownField";
import { IdProofTypes, STORAGE_VARIANTS } from "@/constants/common";
import ImageUpload from "@/components/ImageUpload";
import { useFetchMobileBrandScheme } from "@/hooks/use-fetch-mobile-brand";

interface FormData {
  // Step 1: Customer Details
  customerName?: string;
  mobileNumber?: string;
  address?: string;
  idProofType?: string;
  otherIdProofType?: string;
  idProofNumber?: string;
  customerPhoto?: string[]; // Array of image URIs
  idProofFront?: string[]; // Array of image URIs
  idProofBack?: string[]; // Array of image URIs

  // Step 2: Mobile Details
  mobileBrand?: string;
  mobileModel?: string;
  otherMobileModel?: string;
  imei1?: string;
  imei2?: string;
  storageVariant?: string;
  otherStorageVariant?: string;
  mobileCondition?: string;

  // Step 3: Device Photos
  deviceFrontView?: string[]; // Array of image URIs
  deviceBackView?: string[]; // Array of image URIs
  deviceLeftSide?: string[]; // Array of image URIs
  deviceRightSide?: string[]; // Array of image URIs

  // Additional fields for optional photos
  additionalPhotos?: string[]; // Array of image URIs
}

export default function NewTransaction() {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState<FormData>({});
  // const [mobileModel, setMobileModel] = useState<string[]>([]);

  // useEffect(() => {
  //   if(formData?.mobileBrand){
  //     const model = useFetchMobileBrandScheme('Model', formData.mobileBrand);
  //     // setMobileModel(model)
  //   }
  // }, [formData.mobileBrand]);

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

  const mobileBrand = useFetchMobileBrandScheme("Brand");
  const mobileModel = useFetchMobileBrandScheme("Model", formData.mobileBrand);

  const prepareApiPayload = (data: FormData) => {
    return {
      customerDetails: {
        customerName: data.customerName || null,
        mobileNumber: data.mobileNumber || null,
        address: data.address || null,
        idProofType: data.idProofType || null,
        otherIdProofType: data.otherIdProofType || null,
        idProofNumber: data.idProofNumber || null,
        customerPhoto: data.customerPhoto || [],
        idProofFront: data.idProofFront || [],
        idProofBack: data.idProofBack || [],
      },
      mobileDetails: {
        mobileBrand: data.mobileBrand || null,
        mobileModel: data.mobileModel || null,
        otherMobileModel: data.otherMobileModel || null,
        imei1: data.imei1 || null,
        imei2: data.imei2 || null,
        storageVariant: data.storageVariant || null,
        otherStorageVariant: data.otherStorageVariant || null,
        mobileCondition: data.mobileCondition || null,
      },
      devicePhotos: {
        deviceFrontView: data.deviceFrontView || [],
        deviceBackView: data.deviceBackView || [],
        deviceLeftSide: data.deviceLeftSide || [],
        deviceRightSide: data.deviceRightSide || [],
        additionalPhotos: data.additionalPhotos || [],
      },
    };
  };

  return (
    <View style={styles.container}>
      {/* Stepper */}
      <Stepper steps={steps} currentStep={currentStep} />

      {/* Scrollable Form Content */}
      <ScrollView
        style={styles.scrollContainer}
        contentContainerStyle={styles.scrollContent}
      >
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
                label={
                  transactionFormConfig.customerDetails.idProofNumber.label
                }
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

          {currentStep === 1 && (
            <>
              <DropdownField
                label={transactionFormConfig.mobileDetails.mobileBrand.label}
                options={mobileBrand}
                value={formData.mobileBrand || ""}
                onValueChange={(value) =>
                  setFormData({ ...formData, mobileBrand: value })
                }
                required={
                  transactionFormConfig.mobileDetails.mobileBrand.required
                }
              />

              <DropdownField
                label={transactionFormConfig.mobileDetails.mobileModel.label}
                options={[...mobileModel, "Other"]}
                value={formData.mobileModel || ""}
                onValueChange={(value) =>
                  setFormData({ ...formData, mobileModel: value })
                }
                required={
                  transactionFormConfig.mobileDetails.mobileModel.required
                }
              />

              {formData.mobileModel === "Other" && (
                <FormField
                  label={
                    transactionFormConfig.mobileDetails.otherMobileModel.label
                  }
                  value={formData.otherMobileModel || ""}
                  onChangeText={(text) =>
                    setFormData({ ...formData, otherMobileModel: text })
                  }
                  required={true}
                />
              )}

              <FormField
                label={transactionFormConfig.mobileDetails.imei1.label}
                value={formData.imei1 || ""}
                onChangeText={(text) =>
                  setFormData({ ...formData, imei1: text })
                }
                required={transactionFormConfig.mobileDetails.imei1.required}
              />
              <FormField
                label={transactionFormConfig.mobileDetails.imei2.label}
                value={formData.imei2 || ""}
                onChangeText={(text) =>
                  setFormData({ ...formData, imei2: text })
                }
                required={transactionFormConfig.mobileDetails.imei2.required}
              />

              <DropdownField
                label={transactionFormConfig.mobileDetails.storageVariant.label}
                options={STORAGE_VARIANTS}
                value={formData.storageVariant || ""}
                onValueChange={(value) =>
                  setFormData({ ...formData, storageVariant: value })
                }
                required={
                  transactionFormConfig.mobileDetails.storageVariant.required
                }
              />

              {formData.storageVariant === "Other" && (
                <FormField
                  label={
                    transactionFormConfig.mobileDetails.otherStorageVariant
                      .label
                  }
                  value={formData.otherStorageVariant || ""}
                  onChangeText={(text) =>
                    setFormData({ ...formData, otherStorageVariant: text })
                  }
                  required={true}
                />
              )}

              <FormField
                label={
                  transactionFormConfig.mobileDetails.mobileCondition.label
                }
                value={formData.mobileCondition || ""}
                onChangeText={(text) =>
                  setFormData({ ...formData, mobileCondition: text })
                }
                required={
                  transactionFormConfig.mobileDetails.mobileCondition.required
                }
              />
            </>
          )}

{currentStep === 2 &&(
  <>
    <ImageUpload
                label={transactionFormConfig.devicePhotos.frontView.label}
                required={false}
                images={formData.deviceFrontView || []}
                onImagesChange={(images) =>
                  setFormData({ ...formData, deviceFrontView: images })
                }
              />
               <ImageUpload
                label={transactionFormConfig.devicePhotos.backView.label}
                required={false}
                images={formData.deviceBackView || []}
                onImagesChange={(images) =>
                  setFormData({ ...formData, deviceBackView: images })
                }
              />
               <ImageUpload
                label={transactionFormConfig.devicePhotos.leftSide.label}
                required={false}
                images={formData.deviceLeftSide || []}
                onImagesChange={(images) =>
                  setFormData({ ...formData, deviceLeftSide: images })
                }
              />
               <ImageUpload
                label={transactionFormConfig.devicePhotos.rightSide.label}
                required={false}
                images={formData.deviceRightSide || []}
                onImagesChange={(images) =>
                  setFormData({ ...formData, deviceRightSide: images })
                }
              />
  </>
)}

{currentStep === 3 &&(<></>)}
{currentStep === 4 &&(<></>)}
{currentStep === 5 && (
  <ScrollView style={styles.previewContainer}>
    <Text style={styles.previewHeading}>Review & Submit</Text>

    {/* Customer Details */}
    <View style={styles.previewSection}>
      <Text style={styles.sectionHeading}>Customer Details</Text>
      <Text style={styles.previewText}>Name: {formData.customerName || "N/A"}</Text>
      <Text style={styles.previewText}>Mobile Number: {formData.mobileNumber || "N/A"}</Text>
      <Text style={styles.previewText}>Address: {formData.address || "N/A"}</Text>
      <Text style={styles.previewText}>ID Proof Type: {formData.idProofType || "N/A"}</Text>
      {formData.idProofType === "Other" && (
        <Text style={styles.previewText}>Other ID Proof Type: {formData.otherIdProofType || "N/A"}</Text>
      )}
      <Text style={styles.previewText}>ID Proof Number: {formData.idProofNumber || "N/A"}</Text>
      <View style={styles.imagePreviewContainer}>
        <Text style={styles.previewText}>Customer Photo:</Text>
        {formData.customerPhoto?.map((uri, index) => (
          <Image key={index} source={{ uri }} style={styles.previewImage} />
        ))}
      </View>
      <View style={styles.imagePreviewContainer}>
        <Text style={styles.previewText}>ID Proof Front:</Text>
        {formData.idProofFront?.map((uri, index) => (
          <Image key={index} source={{ uri }} style={styles.previewImage} />
        ))}
      </View>
      <View style={styles.imagePreviewContainer}>
        <Text style={styles.previewText}>ID Proof Back:</Text>
        {formData.idProofBack?.map((uri, index) => (
          <Image key={index} source={{ uri }} style={styles.previewImage} />
        ))}
      </View>
    </View>

    {/* Mobile Details */}
    <View style={styles.previewSection}>
      <Text style={styles.sectionHeading}>Mobile Details</Text>
      <Text style={styles.previewText}>Brand: {formData.mobileBrand || "N/A"}</Text>
      <Text style={styles.previewText}>Model: {formData.mobileModel || "N/A"}</Text>
      {formData.mobileModel === "Other" && (
        <Text style={styles.previewText}>Other Model: {formData.otherMobileModel || "N/A"}</Text>
      )}
      <Text style={styles.previewText}>IMEI 1: {formData.imei1 || "N/A"}</Text>
      <Text style={styles.previewText}>IMEI 2: {formData.imei2 || "N/A"}</Text>
      <Text style={styles.previewText}>Storage Variant: {formData.storageVariant || "N/A"}</Text>
      {formData.storageVariant === "Other" && (
        <Text style={styles.previewText}>Other Storage Variant: {formData.otherStorageVariant || "N/A"}</Text>
      )}
      <Text style={styles.previewText}>Condition: {formData.mobileCondition || "N/A"}</Text>
    </View>

    {/* Device Photos */}
    <View style={styles.previewSection}>
      <Text style={styles.sectionHeading}>Device Photos</Text>
      <View style={styles.imagePreviewContainer}>
        <Text style={styles.previewText}>Front View:</Text>
        {formData.deviceFrontView?.map((uri, index) => (
          <Image key={index} source={{ uri }} style={styles.previewImage} />
        ))}
      </View>
      <View style={styles.imagePreviewContainer}>
        <Text style={styles.previewText}>Back View:</Text>
        {formData.deviceBackView?.map((uri, index) => (
          <Image key={index} source={{ uri }} style={styles.previewImage} />
        ))}
      </View>
      <View style={styles.imagePreviewContainer}>
        <Text style={styles.previewText}>Left Side:</Text>
        {formData.deviceLeftSide?.map((uri, index) => (
          <Image key={index} source={{ uri }} style={styles.previewImage} />
        ))}
      </View>
      <View style={styles.imagePreviewContainer}>
        <Text style={styles.previewText}>Right Side:</Text>
        {formData.deviceRightSide?.map((uri, index) => (
          <Image key={index} source={{ uri }} style={styles.previewImage} />
        ))}
      </View>
    </View>
  </ScrollView>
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
        {
          currentStep <5 ? 
          <TouchableOpacity onPress={handleNext} style={styles.nextButton}>
          <Text style={styles.buttonText}>Next</Text>
        </TouchableOpacity>:
        <TouchableOpacity onPress={()=>{
          const preparedData = prepareApiPayload(formData);
          console.log("Prepared JSON for API:", preparedData);      
        }} style={styles.nextButton}>
        <Text style={styles.buttonText}>Submit</Text>
      </TouchableOpacity>
      
        }
       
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

  previewContainer: {
    flex: 1,
    padding: 16,
  },
  previewHeading: {
    fontSize: 18,
    fontWeight: "bold",
    color: COLORS.primaryText,
    marginBottom: 16,
  },
  previewSection: {
    marginBottom: 24,
  },
  sectionHeading: {
    fontSize: 16,
    fontWeight: "600",
    color: COLORS.primaryText,
    marginBottom: 8,
  },
  previewText: {
    fontSize: 14,
    color: COLORS.secondaryText,
    marginBottom: 4,
  },
  imagePreviewContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginTop: 8,
  },
  previewImage: {
    width: 80,
    height: 80,
    borderRadius: 8,
    marginRight: 8,
    marginBottom: 8,
  },
});
