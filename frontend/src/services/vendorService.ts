import apiClient from './apiClient';

export const getAllVendors = async () => {
  try {
    const response = await apiClient.get('/vendors');
    return response.data;
  } catch (error) {
    console.error('Error fetching vendors:', error);
    return { success: false, error: 'Failed to fetch vendors' };
  }
};

export const getVendorById = async (id: string) => {
  try {
    const response = await apiClient.get(`/vendors/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching vendor:', error);
    return { success: false, error: 'Failed to fetch vendor' };
  }
};

export const createVendor = async (data: {
  name: string;
  email: string;
  phone?: string;
  address?: string;
}) => {
  try {
    const response = await apiClient.post('/vendors', data);
    return response.data;
  } catch (error) {
    console.error('Error creating vendor:', error);
    return { success: false, error: 'Failed to create vendor' };
  }
};

export const updateVendor = async (id: string, data: any) => {
  try {
    const response = await apiClient.put(`/vendors/${id}`, data);
    return response.data;
  } catch (error) {
    console.error('Error updating vendor:', error);
    return { success: false, error: 'Failed to update vendor' };
  }
};

export const deleteVendor = async (id: string) => {
  try {
    const response = await apiClient.delete(`/vendors/${id}`);
    return response.data;
  } catch (error: any) {
    console.error('Error deleting vendor:', error);
    // Extract error message from backend response
    const errorMessage = error.response?.data?.error || 'Failed to delete vendor';
    return { success: false, error: errorMessage };
  }
};
