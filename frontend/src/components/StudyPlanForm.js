import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '@mui/material/styles';
import { api } from '../services/api';
import Paper from '@mui/material/Paper';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import IconButton from '@mui/material/IconButton';
import Alert from '@mui/material/Alert';
import { 
  Add, 
  Delete, 
  School,
  Title,
  Description,
  Schedule,
  Subject
} from '@mui/icons-material';

const DIFFICULTY_LEVELS = [
  { value: 'BEGINNER', label: 'Beginner' },
  { value: 'INTERMEDIATE', label: 'Intermediate' },
  { value: 'ADVANCED', label: 'Advanced' }
];

export default function StudyPlanForm() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const theme = useTheme();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    deadline: '',
    subjects: [{ name: '', difficultyLevel: 'BEGINNER', timeAllocationMinutes: 60 }]
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (field) => (e) => {
    setFormData(prev => ({ ...prev, [field]: e.target.value }));
    if (error) setError('');
  };

  const handleSubjectChange = (index, field) => (e) => {
    const newSubjects = [...formData.subjects];
    newSubjects[index][field] = e.target.value;
    setFormData(prev => ({ ...prev, subjects: newSubjects }));
  };

  const addSubject = () => {
    setFormData(prev => ({
      ...prev,
      subjects: [...prev.subjects, { name: '', difficultyLevel: 'BEGINNER', timeAllocationMinutes: 60 }]
    }));
  };

  const removeSubject = (index) => {
    if (formData.subjects.length > 1) {
      const newSubjects = formData.subjects.filter((_, i) => i !== index);
      setFormData(prev => ({ ...prev, subjects: newSubjects }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    
    try {
      const payload = {
        title: formData.title,
        description: formData.description,
        deadline: formData.deadline || null,
        subjects: formData.subjects.map(subject => ({
          name: subject.name,
          difficultyLevel: subject.difficultyLevel,
          timeAllocationMinutes: parseInt(subject.timeAllocationMinutes)
        }))
      };
      
      await api.post('/api/plans', payload);
      navigate('/dashboard');
    } catch (err) {
      setError(err.message || 'Failed to create study plan');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Container maxWidth="md">
      <Box sx={{ py: 4 }}>
        <Paper elevation={0} sx={{ 
          p: 4,
          background: theme.palette.mode === 'light' 
            ? 'rgba(255, 255, 255, 0.1)'
            : 'rgba(30, 30, 30, 0.9)',
          backdropFilter: 'blur(20px)',
          border: theme.palette.mode === 'light' 
            ? '1px solid rgba(255, 255, 255, 0.2)'
            : '1px solid rgba(255, 255, 255, 0.15)',
          borderRadius: 4
        }}>
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
            <School sx={{ mr: 2, color: '#667eea', fontSize: '2rem' }} />
            <Typography variant="h4" sx={{ 
              fontWeight: 600,
              color: theme.palette.mode === 'light' ? 'white' : '#ffffff'
            }}>
              Create Study Plan
            </Typography>
          </Box>
          
          {error && (
            <Alert severity="error" sx={{ mb: 3 }}>
              {error}
            </Alert>
          )}
          
          <Box component="form" onSubmit={handleSubmit}>
            <Grid container spacing={3}>
              <Grid item xs={12}>
                <TextField
                  label="Plan Title"
                  value={formData.title}
                  onChange={handleChange('title')}
                  required
                  fullWidth
                  InputProps={{
                    startAdornment: <Title sx={{ mr: 1, color: 'rgba(255, 255, 255, 0.7)' }} />
                  }}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      color: theme.palette.mode === 'light' ? 'white' : '#ffffff',
                      '& fieldset': {
                        borderColor: theme.palette.mode === 'light' 
                          ? 'rgba(255, 255, 255, 0.3)'
                          : 'rgba(255, 255, 255, 0.4)',
                      },
                      '&:hover fieldset': {
                        borderColor: theme.palette.mode === 'light' 
                          ? 'rgba(255, 255, 255, 0.5)'
                          : 'rgba(255, 255, 255, 0.6)',
                      },
                      '&.Mui-focused fieldset': {
                        borderColor: '#667eea',
                      },
                    },
                    '& .MuiInputLabel-root': {
                      color: theme.palette.mode === 'light' 
                        ? 'rgba(255, 255, 255, 0.7)'
                        : 'rgba(255, 255, 255, 0.8)',
                      '&.Mui-focused': {
                        color: '#667eea',
                      },
                    },
                  }}
                />
              </Grid>
              
              <Grid item xs={12}>
                <TextField
                  label="Description"
                  value={formData.description}
                  onChange={handleChange('description')}
                  fullWidth
                  multiline
                  rows={3}
                  InputProps={{
                    startAdornment: <Description sx={{ mr: 1, color: 'rgba(255, 255, 255, 0.7)' }} />
                  }}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      color: theme.palette.mode === 'light' ? 'white' : '#ffffff',
                      '& fieldset': {
                        borderColor: theme.palette.mode === 'light' 
                          ? 'rgba(255, 255, 255, 0.3)'
                          : 'rgba(255, 255, 255, 0.4)',
                      },
                      '&:hover fieldset': {
                        borderColor: theme.palette.mode === 'light' 
                          ? 'rgba(255, 255, 255, 0.5)'
                          : 'rgba(255, 255, 255, 0.6)',
                      },
                      '&.Mui-focused fieldset': {
                        borderColor: '#667eea',
                      },
                    },
                    '& .MuiInputLabel-root': {
                      color: theme.palette.mode === 'light' 
                        ? 'rgba(255, 255, 255, 0.7)'
                        : 'rgba(255, 255, 255, 0.8)',
                      '&.Mui-focused': {
                        color: '#667eea',
                      },
                    },
                  }}
                />
              </Grid>
              
              <Grid item xs={12} md={6}>
                <TextField
                  label="Deadline"
                  type="date"
                  value={formData.deadline}
                  onChange={handleChange('deadline')}
                  fullWidth
                  InputLabelProps={{ shrink: true }}
                  InputProps={{
                    startAdornment: <Schedule sx={{ mr: 1, color: 'rgba(255, 255, 255, 0.7)' }} />
                  }}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      color: theme.palette.mode === 'light' ? 'white' : '#ffffff',
                      '& fieldset': {
                        borderColor: theme.palette.mode === 'light' 
                          ? 'rgba(255, 255, 255, 0.3)'
                          : 'rgba(255, 255, 255, 0.4)',
                      },
                      '&:hover fieldset': {
                        borderColor: theme.palette.mode === 'light' 
                          ? 'rgba(255, 255, 255, 0.5)'
                          : 'rgba(255, 255, 255, 0.6)',
                      },
                      '&.Mui-focused fieldset': {
                        borderColor: '#667eea',
                      },
                    },
                    '& .MuiInputLabel-root': {
                      color: theme.palette.mode === 'light' 
                        ? 'rgba(255, 255, 255, 0.7)'
                        : 'rgba(255, 255, 255, 0.8)',
                      '&.Mui-focused': {
                        color: '#667eea',
                      },
                    },
                  }}
                />
              </Grid>
              
              <Grid item xs={12}>
                <Typography variant="h6" sx={{ 
                  mb: 2,
                  color: theme.palette.mode === 'light' ? 'white' : '#ffffff',
                  display: 'flex',
                  alignItems: 'center'
                }}>
                  <Subject sx={{ mr: 1 }} />
                  Subjects
                </Typography>
                
                {formData.subjects.map((subject, index) => (
                  <Paper key={index} elevation={0} sx={{ 
                    p: 2, 
                    mb: 2,
                    background: theme.palette.mode === 'light' 
                      ? 'rgba(255, 255, 255, 0.05)'
                      : 'rgba(40, 40, 40, 0.8)',
                    border: theme.palette.mode === 'light' 
                      ? '1px solid rgba(255, 255, 255, 0.1)'
                      : '1px solid rgba(255, 255, 255, 0.1)',
                    borderRadius: 2
                  }}>
                    <Grid container spacing={2} alignItems="center">
                      <Grid item xs={12} md={4}>
                        <TextField
                          label="Subject Name"
                          value={subject.name}
                          onChange={handleSubjectChange(index, 'name')}
                          required
                          fullWidth
                          size="small"
                          sx={{
                            '& .MuiOutlinedInput-root': {
                              color: theme.palette.mode === 'light' ? 'white' : '#ffffff',
                              '& fieldset': {
                                borderColor: theme.palette.mode === 'light' 
                                  ? 'rgba(255, 255, 255, 0.3)'
                                  : 'rgba(255, 255, 255, 0.4)',
                              },
                              '&:hover fieldset': {
                                borderColor: theme.palette.mode === 'light' 
                                  ? 'rgba(255, 255, 255, 0.5)'
                                  : 'rgba(255, 255, 255, 0.6)',
                              },
                              '&.Mui-focused fieldset': {
                                borderColor: '#667eea',
                              },
                            },
                            '& .MuiInputLabel-root': {
                              color: theme.palette.mode === 'light' 
                                ? 'rgba(255, 255, 255, 0.7)'
                                : 'rgba(255, 255, 255, 0.8)',
                              '&.Mui-focused': {
                                color: '#667eea',
                              },
                            },
                          }}
                        />
                      </Grid>
                      
                      <Grid item xs={12} md={3}>
                        <FormControl fullWidth size="small">
                          <InputLabel sx={{ 
                            color: theme.palette.mode === 'light' 
                              ? 'rgba(255, 255, 255, 0.7)'
                              : 'rgba(255, 255, 255, 0.8)'
                          }}>
                            Difficulty
                          </InputLabel>
                          <Select
                            value={subject.difficultyLevel}
                            onChange={handleSubjectChange(index, 'difficultyLevel')}
                            sx={{
                              color: theme.palette.mode === 'light' ? 'white' : '#ffffff',
                              '& .MuiOutlinedInput-notchedOutline': {
                                borderColor: theme.palette.mode === 'light' 
                                  ? 'rgba(255, 255, 255, 0.3)'
                                  : 'rgba(255, 255, 255, 0.4)',
                              },
                              '&:hover .MuiOutlinedInput-notchedOutline': {
                                borderColor: theme.palette.mode === 'light' 
                                  ? 'rgba(255, 255, 255, 0.5)'
                                  : 'rgba(255, 255, 255, 0.6)',
                              },
                              '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                borderColor: '#667eea',
                              },
                            }}
                          >
                            {DIFFICULTY_LEVELS.map((level) => (
                              <MenuItem key={level.value} value={level.value}>
                                {level.label}
                              </MenuItem>
                            ))}
                          </Select>
                        </FormControl>
                      </Grid>
                      
                      <Grid item xs={12} md={3}>
                        <TextField
                          label="Time (minutes)"
                          type="number"
                          value={subject.timeAllocationMinutes}
                          onChange={handleSubjectChange(index, 'timeAllocationMinutes')}
                          required
                          fullWidth
                          size="small"
                          inputProps={{ min: 1 }}
                          sx={{
                            '& .MuiOutlinedInput-root': {
                              color: theme.palette.mode === 'light' ? 'white' : '#ffffff',
                              '& fieldset': {
                                borderColor: theme.palette.mode === 'light' 
                                  ? 'rgba(255, 255, 255, 0.3)'
                                  : 'rgba(255, 255, 255, 0.4)',
                              },
                              '&:hover fieldset': {
                                borderColor: theme.palette.mode === 'light' 
                                  ? 'rgba(255, 255, 255, 0.5)'
                                  : 'rgba(255, 255, 255, 0.6)',
                              },
                              '&.Mui-focused fieldset': {
                                borderColor: '#667eea',
                              },
                            },
                            '& .MuiInputLabel-root': {
                              color: theme.palette.mode === 'light' 
                                ? 'rgba(255, 255, 255, 0.7)'
                                : 'rgba(255, 255, 255, 0.8)',
                              '&.Mui-focused': {
                                color: '#667eea',
                              },
                            },
                          }}
                        />
                      </Grid>
                      
                      <Grid item xs={12} md={2}>
                        <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
                          {formData.subjects.length > 1 && (
                            <IconButton 
                              onClick={() => removeSubject(index)}
                              sx={{ color: '#ef4444' }}
                            >
                              <Delete />
                            </IconButton>
                          )}
                        </Box>
                      </Grid>
                    </Grid>
                  </Paper>
                ))}
                
                <Button
                  onClick={addSubject}
                  startIcon={<Add />}
                  sx={{
                    color: '#667eea',
                    borderColor: '#667eea',
                    '&:hover': {
                      borderColor: '#5a67d8',
                      background: 'rgba(102, 126, 234, 0.1)'
                    }
                  }}
                  variant="outlined"
                >
                  Add Subject
                </Button>
              </Grid>
              
              <Grid item xs={12}>
                <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 2 }}>
                  <Button
                    onClick={() => navigate('/dashboard')}
                    sx={{ color: 'rgba(255, 255, 255, 0.7)' }}
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    disabled={submitting}
                    sx={{
                      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                      borderRadius: 3,
                      px: 4,
                      py: 1.5,
                      fontWeight: 600,
                      '&:hover': {
                        background: 'linear-gradient(135deg, #5a67d8 0%, #6b46c1 100%)',
                        transform: 'translateY(-2px)',
                        boxShadow: '0 10px 25px rgba(102, 126, 234, 0.3)'
                      },
                      '&:disabled': {
                        background: 'rgba(255, 255, 255, 0.1)',
                        color: 'rgba(255, 255, 255, 0.5)'
                      }
                    }}
                  >
                    {submitting ? 'Creating...' : 'Create Plan'}
                  </Button>
                </Box>
              </Grid>
            </Grid>
          </Box>
        </Paper>
      </Box>
    </Container>
  );
}


