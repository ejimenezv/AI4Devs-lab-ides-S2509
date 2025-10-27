import axios from 'axios';
import { CandidateFormData, Candidate } from '../types/candidate.types';

const API_BASE_URL = 'http://localhost:3010/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const candidateService = {
  async createCandidate(candidateData: CandidateFormData) {
    const formData = new FormData();

    // Convertir los datos del candidato a JSON y añadirlos al FormData
    const candidatePayload = {
      firstName: candidateData.firstName,
      lastName: candidateData.lastName,
      email: candidateData.email,
      phone: candidateData.phone,
      address: candidateData.address,
      educations: candidateData.educations,
      workExperiences: candidateData.workExperiences,
    };

    formData.append('candidateData', JSON.stringify(candidatePayload));

    // Añadir el archivo CV si existe
    if (candidateData.cv) {
      formData.append('cv', candidateData.cv);
    }

    const response = await axios.post(`${API_BASE_URL}/candidates`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });

    return response.data;
  },

  async getAllCandidates(): Promise<{ success: boolean; candidates: Candidate[] }> {
    const response = await api.get('/candidates');
    return response.data;
  },

  async getCandidateById(id: string): Promise<{ success: boolean; candidate: Candidate }> {
    const response = await api.get(`/candidates/${id}`);
    return response.data;
  },

  async deleteCandidate(id: string): Promise<{ success: boolean; message: string }> {
    const response = await api.delete(`/candidates/${id}`);
    return response.data;
  },
};
