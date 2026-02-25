import { useState } from 'react';
import {
  Container,
  Typography,
  Box,
  Paper,
  CssBaseline,
  ThemeProvider,
} from '@mui/material';
import { Science } from '@mui/icons-material';
import { theme } from './theme';
import { scientists, studentInfo } from './data/scientists';
import ScientistCard from './components/ScientistCard';

function App() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % scientists.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + scientists.length) % scientists.length);
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box
        sx={{
          minHeight: '100vh',
          bgcolor: 'background.default',
          py: 4,
          px: 2,
        }}
      >
        <Container maxWidth="md">
          {/* Header Section */}
          <Box sx={{ textAlign: 'center', mb: 4 }}>
            <Science sx={{ fontSize: 48, color: 'primary.main', mb: 2 }} />
            <Typography 
              variant="h2" 
              component="h1" 
              color="primary.main"
              sx={{ mb: 3 }}
            >
              Legendary Scientists
            </Typography>
            
            <Paper 
              elevation={2} 
              sx={{ 
                p: 3, 
                maxWidth: 500, 
                mx: 'auto',
                bgcolor: 'background.paper',
                borderRadius: 2,
              }}
            >
              <Typography variant="h6" gutterBottom color="text.primary">
                {studentInfo.fullName}
              </Typography>
              <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2, flexWrap: 'wrap' }}>
                <Typography variant="body1" color="text.secondary">
                  <strong>Subject:</strong> {studentInfo.subject}
                </Typography>
                <Typography variant="body1" color="text.secondary">
                  <strong>Section:</strong> {studentInfo.section}
                </Typography>
              </Box>
            </Paper>
          </Box>

          {/* Main Card Section */}
          <ScientistCard
            scientist={scientists[currentIndex]}
            onNext={handleNext}
            onPrev={handlePrev}
          />
        </Container>
      </Box>
    </ThemeProvider>
  );
}

export default App;