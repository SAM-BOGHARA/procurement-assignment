import apiClient from './apiClient';

export const sendRFPToVendors = async (rfpId: string, vendorIds: string[]) => {
  try {
    const response = await apiClient.post('/email/send-rfp', {
      rfpId,
      vendorIds,
    });
    return response.data;
  } catch (error) {
    console.error('Error sending RFP to vendors:', error);
    return { success: false, error: 'Failed to send RFP' };
  }
};

export const checkInbox = async () => {
  try {
    const response = await apiClient.post('/email/check-inbox');
    return response.data;
  } catch (error) {
    console.error('Error checking inbox:', error);
    return { success: false, error: 'Failed to check inbox' };
  }
};
