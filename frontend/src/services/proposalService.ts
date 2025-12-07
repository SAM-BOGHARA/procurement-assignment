import apiClient from './apiClient';

export const simulateVendorResponse = async (
  rfpId: string,
  vendorId: string,
  responseText: string
) => {
  try {
    const response = await apiClient.post('/proposals/simulate', {
      rfpId,
      vendorId,
      responseText,
    });
    return response.data;
  } catch (error) {
    console.error('Error simulating vendor response:', error);
    return { success: false, error: 'Failed to simulate vendor response' };
  }
};

export const getComparison = async (rfpId: string) => {
  try {
    const response = await apiClient.get(`/rfps/${rfpId}/comparison`);
    return response.data;
  } catch (error) {
    console.error('Error fetching comparison:', error);
    return { success: false, error: 'Failed to fetch comparison' };
  }
};
