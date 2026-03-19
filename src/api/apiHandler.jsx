import { axiosClient } from "./apiClient";

// Auth
export const register = async (data) => {
    try { return await axiosClient.post('auth/register', data); }
    catch (error) { throw error; }
};

export const login = async (data) => {
    try { return await axiosClient.post('auth/login', data); }
    catch (error) { throw error; }
};

export const getUserDetails = async () => {
    try { return await axiosClient.get('auth/get-user-details'); }
    catch (error) { throw error; }
};

// Pets - Public
export const getPetList = async (params) => {
    try { return await axiosClient.get('pet/list', { params }); }
    catch (error) { throw error; }
};

export const getPetDetail = async (id) => {
    try { return await axiosClient.get(`pet/detail/${id}`); }
    catch (error) { throw error; }
};

// Pets - Admin
export const getAdminPetList = async (params) => {
    try { return await axiosClient.get('pet/admin-list', { params }); }
    catch (error) { throw error; }
};

export const addPet = async (data) => {
    try { return await axiosClient.post('pet/add', data); }
    catch (error) { throw error; }
};

export const editPet = async (id, data) => {
    try { return await axiosClient.put(`pet/edit/${id}`, data); }
    catch (error) { throw error; }
};

export const deletePet = async (id) => {
    try { return await axiosClient.delete(`pet/delete/${id}`); }
    catch (error) { throw error; }
};

// Adoptions - User
export const applyAdoption = async (data) => {
    try { return await axiosClient.post('adoption/apply', data); }
    catch (error) { throw error; }
};

export const getMyApplications = async () => {
    try { return await axiosClient.get('adoption/my-applications'); }
    catch (error) { throw error; }
};

// Adoptions - Admin
export const getAllApplications = async (params) => {
    try { return await axiosClient.get('adoption/all-applications', { params }); }
    catch (error) { throw error; }
};

export const updateApplicationStatus = async (id, data) => {
    try { return await axiosClient.put(`adoption/update-status/${id}`, data); }
    catch (error) { throw error; }
};
