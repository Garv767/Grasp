import React, { useState, useEffect } from 'react';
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
import Alert from '@mui/material/Alert';
import { 
  PlayArrow,
  School,
  Timer,
  Assessment,
  Notes,
  Subject
} from '@mui/icons-material';

export default function SessionLogger() {
  const { user } = useAuth();
  const theme = useTheme();
  const [formData, setFormData] = useState({
    planId: '',
    subjectId: '',
    durationMinutes: 60,
    completionPercent: 0,
    performanceScore: 5,
    notes: ''
  });
  const [plans, setPlans] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    loadStudyPlans();
  }, []);

  useEffect(() => {
    if (formData.planId) {
      loadSubjects(formData.planId);
    } else {
      setSubjects([]);
    }
  }, [formData.planId]);

  const loadStudyPlans = async () => {
    try {
      const data = await api.get('/api/plans');
      setPlans(data);
    } catch (err) {
      setError('Failed to load study plans');
    }
  };

  const loadSubjects = async (planId) => {
    try {
      const plan = plans.find(p => p.id === planId);
      if (plan && plan.subjects) {
        setSubjects(plan.subjects);
      }
    } catch (err) {
      setError('Failed to load subjects');
    }
  };

  const handleChange = (field) => (e) => {
    const value = e.target.value;
    setFormData(prev => ({ ...prev, [field]: value }));
    if (error) setError('');
    if (success) setSuccess('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    setSuccess('');
    
    try {
      const payload = {
        planId: parseInt(formData.planId),
        subjectId: parseInt(formData.subjectId),
        durationMinutes: parseInt(formData.durationMinutes),
        completionPercent: parseFloat(formData.completionPercent),
        performanceScore: parseInt(formData.performanceScore),
        notes: formData.notes
      };
      
      await api.post('/api/sessions', payload);
      setSuccess('Session logged successfully!');
      setFormData({
        planId: '',
        subjectId: '',
        durationMinutes: 60,
        completionPercent: 0,
        performanceScore: 5,
        notes: ''
      });
    } catch (err) {
      setError(err.message || 'Failed to log session');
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
            <PlayArrow sx={{ mr: 2, color: '#667eea', fontSize: '2rem' }} />
            <Typography variant="h4" sx={{ 
              fontWeight: 600,
              color: theme.palette.mode === 'light' ? 'white' : '#ffffff'
            }}>
              Log Study Session
            </Typography>
          </Box>
          
          {error && (
            <Alert severity="error" sx={{ mb: 3 }}>
              {error}
            </Alert>
          )}
          
          {success && (
            <Alert severity="success" sx={{ mb: 3 }}>
              {success}
            </Alert>
          )}
          
        <Box component="form" onSubmit={handleSubmit}>
            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <FormControl fullWidth>
                  <InputLabel sx={{ 
                    color: theme.palette.mode === 'light' 
                      ? 'rgba(255, 255, 255, 0.7)'
                      : 'rgba(255, 255, 255, 0.8)'
                  }}>
                    Study Plan
                  </InputLabel>
                  <Select
                    value={formData.planId}
                    onChange={handleChange('planId')}
                    required
                    startAdornment={<School sx={{ mr: 1, color: 'rgba(255, 255, 255, 0.7)' }} />}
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
                    {plans.map((plan) => (
                      <MenuItem key={plan.id} value={plan.id}>
                        {plan.title}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
              
              <Grid item xs={12} md={6}>
                <FormControl fullWidth>
                  <InputLabel sx={{ 
                    color: theme.palette.mode === 'light' 
                      ? 'rgba(255, 255, 255, 0.7)'
                      : 'rgba(255, 255, 255, 0.8)'
                  }}>
                    Subject
                  </InputLabel>
                  <Select
                    value={formData.subjectId}
                    onChange={handleChange('subjectId')}
                    required
                    disabled={!formData.planId}
                    startAdornment={<Subject sx={{ mr: 1, color: 'rgba(255, 255, 255, 0.7)' }} />}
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
                    {subjects.map((subject) => (
                      <MenuItem key={subject.id} value={subject.id}>
                        {subject.name}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
              
              <Grid item xs={12} md={4}>
                <TextField
                  label="Duration (minutes)"
                  type="number"
                  value={formData.durationMinutes}
                  onChange={handleChange('durationMinutes')}
                  required
                  fullWidth
                  inputProps={{ min: 1 }}
                  InputProps={{
                    startAdornment: <Timer sx={{ mr: 1, color: 'rgba(255, 255, 255, 0.7)' }} />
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
              
              <Grid item xs={12} md={4}>
                <TextField
                  label="Completion %"
                  type="number"
                  value={formData.completionPercent}
                  onChange={handleChange('completionPercent')}
                  required
                  fullWidth
                  inputProps={{ min: 0, max: 100, step: 0.1 }}
                  InputProps={{
                    startAdornment: <Assessment sx={{ mr: 1, color: 'rgba(255, 255, 255, 0.7)' }} />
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
              
              <Grid item xs={12} md={4}>
                <TextField
                  label="Performance Score"
                  type="number"
                  value={formData.performanceScore}
                  onChange={handleChange('performanceScore')}
                  required
                  fullWidth
                  inputProps={{ min: 1, max: 10 }}
                  InputProps={{
                    startAdornment: <Assessment sx={{ mr: 1, color: 'rgba(255, 255, 255, 0.7)' }} />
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
                  label="Notes"
                  value={formData.notes}
                  onChange={handleChange('notes')}
                  fullWidth
                  multiline
                  rows={3}
                  InputProps={{
                    startAdornment: <Notes sx={{ mr: 1, color: 'rgba(255, 255, 255, 0.7)' }} />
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
                <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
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
                    startIcon={<PlayArrow />}
                  >
                    {submitting ? 'Logging...' : 'Log Session'}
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


