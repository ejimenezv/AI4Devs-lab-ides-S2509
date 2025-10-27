import React, { useState } from 'react';
import {
  Box,
  Button,
  TextField,
  Typography,
  Paper,
  Grid,
  IconButton,
  Alert,
  CircularProgress,
  Divider,
} from '@mui/material';
import { Add as AddIcon, Delete as DeleteIcon, Upload as UploadIcon } from '@mui/icons-material';
import { useForm, useFieldArray } from 'react-hook-form';
import { candidateService } from '../services/candidateService';
import { CandidateFormData, Education, WorkExperience } from '../types/candidate.types';

const CandidateForm: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedFileName, setSelectedFileName] = useState<string>('');

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
    setValue,
  } = useForm<CandidateFormData>({
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      address: '',
      educations: [{ institution: '', degree: '', fieldOfStudy: '', startDate: '', endDate: '' }],
      workExperiences: [
        { company: '', position: '', description: '', startDate: '', endDate: '', isCurrent: false },
      ],
      cv: null,
    },
  });

  const {
    fields: educationFields,
    append: appendEducation,
    remove: removeEducation,
  } = useFieldArray({
    control,
    name: 'educations',
  });

  const {
    fields: experienceFields,
    append: appendExperience,
    remove: removeExperience,
  } = useFieldArray({
    control,
    name: 'workExperiences',
  });

  const onSubmit = async (data: CandidateFormData) => {
    setLoading(true);
    setError(null);
    setSuccess(false);

    try {
      await candidateService.createCandidate(data);
      setSuccess(true);
      reset();
      setSelectedFileName('');

      // Resetear el campo de archivo
      const fileInput = document.getElementById('cv-upload') as HTMLInputElement;
      if (fileInput) {
        fileInput.value = '';
      }

      setTimeout(() => setSuccess(false), 5000);
    } catch (err: any) {
      console.error('Error al crear candidato:', err);
      if (err.response?.data?.message) {
        setError(err.response.data.message);
      } else if (err.response?.data?.errors) {
        const errorMessages = err.response.data.errors.map((e: any) => e.message).join(', ');
        setError(errorMessages);
      } else {
        setError('No se pudo conectar con el servidor. Por favor, intenta nuevamente.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const fileExtension = file.name.split('.').pop()?.toLowerCase();
      const allowedExtensions = ['pdf', 'doc', 'docx'];

      if (!allowedExtensions.includes(fileExtension || '')) {
        setError('Solo se permiten archivos PDF, DOC o DOCX');
        event.target.value = '';
        return;
      }

      if (file.size > 5 * 1024 * 1024) {
        setError('El archivo es demasiado grande. El tamaño máximo es 5MB');
        event.target.value = '';
        return;
      }

      setSelectedFileName(file.name);
      setValue('cv', file);
      setError(null);
    }
  };

  return (
    <Box sx={{ maxWidth: 1200, margin: '0 auto', padding: 3 }}>
      <Paper elevation={3} sx={{ padding: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Añadir Nuevo Candidato
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
          Complete el formulario para registrar un nuevo candidato en el sistema ATS
        </Typography>

        {success && (
          <Alert severity="success" sx={{ mb: 3 }}>
            ¡Candidato añadido exitosamente! Los datos se han guardado correctamente.
          </Alert>
        )}

        {error && (
          <Alert severity="error" sx={{ mb: 3 }} onClose={() => setError(null)}>
            {error}
          </Alert>
        )}

        <form onSubmit={handleSubmit(onSubmit)}>
          {/* Información Personal */}
          <Typography variant="h6" gutterBottom sx={{ mt: 3 }}>
            Información Personal
          </Typography>
          <Divider sx={{ mb: 2 }} />

          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Nombre *"
                {...register('firstName', {
                  required: 'El nombre es obligatorio',
                  minLength: { value: 2, message: 'Mínimo 2 caracteres' },
                })}
                error={!!errors.firstName}
                helperText={errors.firstName?.message}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Apellido *"
                {...register('lastName', {
                  required: 'El apellido es obligatorio',
                  minLength: { value: 2, message: 'Mínimo 2 caracteres' },
                })}
                error={!!errors.lastName}
                helperText={errors.lastName?.message}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Email *"
                type="email"
                {...register('email', {
                  required: 'El email es obligatorio',
                  pattern: {
                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                    message: 'Email inválido',
                  },
                })}
                error={!!errors.email}
                helperText={errors.email?.message}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Teléfono *"
                {...register('phone', {
                  required: 'El teléfono es obligatorio',
                  pattern: {
                    value: /^[+]?[(]?[0-9]{1,4}[)]?[-\s.]?[(]?[0-9]{1,4}[)]?[-\s.]?[0-9]{1,9}$/,
                    message: 'Teléfono inválido',
                  },
                })}
                error={!!errors.phone}
                helperText={errors.phone?.message}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Dirección *"
                multiline
                rows={2}
                {...register('address', {
                  required: 'La dirección es obligatoria',
                  minLength: { value: 5, message: 'Mínimo 5 caracteres' },
                })}
                error={!!errors.address}
                helperText={errors.address?.message}
              />
            </Grid>
          </Grid>

          {/* Educación */}
          <Typography variant="h6" gutterBottom sx={{ mt: 4 }}>
            Educación *
          </Typography>
          <Divider sx={{ mb: 2 }} />

          {educationFields.map((field, index) => (
            <Box key={field.id} sx={{ mb: 3, p: 2, border: '1px solid #e0e0e0', borderRadius: 1 }}>
              <Grid container spacing={2}>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Institución *"
                    {...register(`educations.${index}.institution`, {
                      required: 'La institución es obligatoria',
                    })}
                    error={!!errors.educations?.[index]?.institution}
                    helperText={errors.educations?.[index]?.institution?.message}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Título/Grado *"
                    {...register(`educations.${index}.degree`, {
                      required: 'El título es obligatorio',
                    })}
                    error={!!errors.educations?.[index]?.degree}
                    helperText={errors.educations?.[index]?.degree?.message}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Campo de Estudio *"
                    {...register(`educations.${index}.fieldOfStudy`, {
                      required: 'El campo de estudio es obligatorio',
                    })}
                    error={!!errors.educations?.[index]?.fieldOfStudy}
                    helperText={errors.educations?.[index]?.fieldOfStudy?.message}
                  />
                </Grid>
                <Grid item xs={12} sm={3}>
                  <TextField
                    fullWidth
                    label="Fecha Inicio *"
                    type="date"
                    InputLabelProps={{ shrink: true }}
                    {...register(`educations.${index}.startDate`, {
                      required: 'La fecha de inicio es obligatoria',
                    })}
                    error={!!errors.educations?.[index]?.startDate}
                    helperText={errors.educations?.[index]?.startDate?.message}
                  />
                </Grid>
                <Grid item xs={12} sm={3}>
                  <TextField
                    fullWidth
                    label="Fecha Fin"
                    type="date"
                    InputLabelProps={{ shrink: true }}
                    {...register(`educations.${index}.endDate`)}
                  />
                </Grid>
                {educationFields.length > 1 && (
                  <Grid item xs={12}>
                    <Button
                      variant="outlined"
                      color="error"
                      size="small"
                      startIcon={<DeleteIcon />}
                      onClick={() => removeEducation(index)}
                    >
                      Eliminar Educación
                    </Button>
                  </Grid>
                )}
              </Grid>
            </Box>
          ))}

          <Button
            variant="outlined"
            startIcon={<AddIcon />}
            onClick={() =>
              appendEducation({ institution: '', degree: '', fieldOfStudy: '', startDate: '', endDate: '' })
            }
            sx={{ mb: 3 }}
          >
            Agregar Educación
          </Button>

          {/* Experiencia Laboral */}
          <Typography variant="h6" gutterBottom sx={{ mt: 4 }}>
            Experiencia Laboral *
          </Typography>
          <Divider sx={{ mb: 2 }} />

          {experienceFields.map((field, index) => (
            <Box key={field.id} sx={{ mb: 3, p: 2, border: '1px solid #e0e0e0', borderRadius: 1 }}>
              <Grid container spacing={2}>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Empresa *"
                    {...register(`workExperiences.${index}.company`, {
                      required: 'La empresa es obligatoria',
                    })}
                    error={!!errors.workExperiences?.[index]?.company}
                    helperText={errors.workExperiences?.[index]?.company?.message}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Cargo *"
                    {...register(`workExperiences.${index}.position`, {
                      required: 'El cargo es obligatorio',
                    })}
                    error={!!errors.workExperiences?.[index]?.position}
                    helperText={errors.workExperiences?.[index]?.position?.message}
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Descripción *"
                    multiline
                    rows={3}
                    {...register(`workExperiences.${index}.description`, {
                      required: 'La descripción es obligatoria',
                    })}
                    error={!!errors.workExperiences?.[index]?.description}
                    helperText={errors.workExperiences?.[index]?.description?.message}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Fecha Inicio *"
                    type="date"
                    InputLabelProps={{ shrink: true }}
                    {...register(`workExperiences.${index}.startDate`, {
                      required: 'La fecha de inicio es obligatoria',
                    })}
                    error={!!errors.workExperiences?.[index]?.startDate}
                    helperText={errors.workExperiences?.[index]?.startDate?.message}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Fecha Fin"
                    type="date"
                    InputLabelProps={{ shrink: true }}
                    {...register(`workExperiences.${index}.endDate`)}
                  />
                </Grid>
                {experienceFields.length > 1 && (
                  <Grid item xs={12}>
                    <Button
                      variant="outlined"
                      color="error"
                      size="small"
                      startIcon={<DeleteIcon />}
                      onClick={() => removeExperience(index)}
                    >
                      Eliminar Experiencia
                    </Button>
                  </Grid>
                )}
              </Grid>
            </Box>
          ))}

          <Button
            variant="outlined"
            startIcon={<AddIcon />}
            onClick={() =>
              appendExperience({
                company: '',
                position: '',
                description: '',
                startDate: '',
                endDate: '',
                isCurrent: false,
              })
            }
            sx={{ mb: 3 }}
          >
            Agregar Experiencia
          </Button>

          {/* Currículum Vitae */}
          <Typography variant="h6" gutterBottom sx={{ mt: 4 }}>
            Currículum Vitae *
          </Typography>
          <Divider sx={{ mb: 2 }} />

          <Box sx={{ mb: 3 }}>
            <input
              accept=".pdf,.doc,.docx"
              style={{ display: 'none' }}
              id="cv-upload"
              type="file"
              onChange={handleFileChange}
            />
            <label htmlFor="cv-upload">
              <Button variant="outlined" component="span" startIcon={<UploadIcon />}>
                Seleccionar CV (PDF, DOC, DOCX)
              </Button>
            </label>
            {selectedFileName && (
              <Typography variant="body2" sx={{ mt: 1 }}>
                Archivo seleccionado: <strong>{selectedFileName}</strong>
              </Typography>
            )}
            <Typography variant="caption" color="text.secondary" display="block" sx={{ mt: 1 }}>
              Tamaño máximo: 5MB
            </Typography>
          </Box>

          {/* Botones */}
          <Box sx={{ display: 'flex', gap: 2, mt: 4 }}>
            <Button
              variant="contained"
              color="primary"
              type="submit"
              disabled={loading}
              size="large"
              sx={{ minWidth: 200 }}
            >
              {loading ? <CircularProgress size={24} /> : 'Guardar Candidato'}
            </Button>
            <Button variant="outlined" onClick={() => reset()} disabled={loading} size="large">
              Cancelar
            </Button>
          </Box>
        </form>
      </Paper>
    </Box>
  );
};

export default CandidateForm;
