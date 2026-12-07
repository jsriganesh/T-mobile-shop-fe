
export interface TransactionFormConfigProp  { type :'none' | 'text' | 'decimal' | 'numeric' | 'tel' | 'search' | 'email' | 'url' }

export const transactionFormConfig = {
    customerDetails: {
      customerName: { label: 'Customer Name', required: true, visible: true ,type: 'text'},
      mobileNumber: { label: 'Mobile Number', required: true, visible: true,type: 'numeric' },
      address: { label: 'Address', required: false, visible: true ,type: 'text'},
      idProofType: { label: 'ID Proof Type', required: true, visible: true,type: 'dropdown' },
      otherIdProofType: { label: 'ID Proof Type', required: false, visible: true,type: 'text' },
      idProofNumber: { label: 'ID Proof Number', required: true, visible: true,type: 'text' },
      idProofPhoto: { label: 'ID Proof Photo', required: true, visible: true },
      customerPhoto: { label: 'Customer Photo', required: true, visible: true },
    },
    mobileDetails: {
      mobileBrand: { label: 'Mobile Brand', required: true, visible: true },
      mobileModel: { label: 'Mobile Model', required: true, visible: true },
      otherMobileModel: { label: 'Other Mobile Model', required: false, visible: true,type: 'text' },

      imei1: { label: 'IMEI 1', required: true, visible: true,type: 'numeric' },
      imei2: { label: 'IMEI 2', required: false, visible: true,type: 'numeric' },
      storageVariant: { label: 'Storage Variant', required: false, visible: true },
      otherStorageVariant:{ label: 'Storage Variant', required: false, visible: true },
      
      // color: { label: 'Color', required: false, visible: true },
      mobileCondition: { label: 'Mobile Condition', required: true, visible: true },
    },
    devicePhotos: {
      frontView: { label: 'Front View', required: true, visible: true },
      backView: { label: 'Back View', required: true, visible: true },
      leftSide: { label: 'Left Side', required: false, visible: true },
      rightSide: { label: 'Right Side', required: false, visible: true },
      imeiPhoto: { label: 'IMEI Photo', required: true, visible: true },
      additionalPhoto: { label: 'Additional Photo', required: false, visible: true },
    },
    verificationDetails: {
      manualVerification: { label: 'Manual Verification', required: true, visible: true },
      govVerification: { label: 'Government Website Verification', required: true, visible: true },
      verificationReference: { label: 'Verification Reference', required: false, visible: true },
      verificationRemarks: { label: 'Verification Remarks', required: false, visible: true },
    },
    purchaseDetails: {
      purchaseAmount: { label: 'Purchase Amount', required: true, visible: true },
      paymentMode: { label: 'Payment Mode', required: true, visible: true },
      purchaseDate: { label: 'Purchase Date', required: true, visible: true },
      additionalRemarks: { label: 'Additional Remarks', required: false, visible: true },
    },
  };