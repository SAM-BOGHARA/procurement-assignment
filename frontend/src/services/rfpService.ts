import apiClient from './apiClient';

export const createRFP = async (description: string) => {
  try {
    const response = await apiClient.post('/rfps/create', { descriptionRaw: description });
    return response.data;
  } catch (error) {
    console.error('Error creating RFP:', error);
    return { success: false, error: 'Failed to create RFP' };
  }
};

export const getAllRFPs = async () => {
  try {
    const response = await apiClient.get('/rfps');
    return response.data;
  } catch (error) {
    console.error('Error fetching RFPs:', error);
    return { success: false, error: 'Failed to fetch RFPs' };
  }
};

export const getRFPById = async (id: string) => {
  try {
    const response = await apiClient.get(`/rfps/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching RFP:', error);
    return { success: false, error: 'Failed to fetch RFP' };
  }
};

export const updateRFP = async (id: string, data: any) => {
  try {
    const response = await apiClient.put(`/rfps/${id}`, data);
    return response.data;
  } catch (error) {
    console.error('Error updating RFP:', error);
    return { success: false, error: 'Failed to update RFP' };
  }
};

export const deleteRFP = async (id: string) => {
  try {
    const response = await apiClient.delete(`/rfps/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error deleting RFP:', error);
    return { success: false, error: 'Failed to delete RFP' };
  }
};
