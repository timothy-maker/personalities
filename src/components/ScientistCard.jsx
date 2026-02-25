import { useState } from 'react';
import {
  Card,
  CardMedia,
  CardContent,
  Typography,
  Button,
  Box,
  Collapse,
  Chip,
  IconButton,
  Fade,
} from '@mui/material';
import {
  NavigateBefore,
  NavigateNext,
  ExpandMore,
  ExpandLess,
} from '@mui/icons-material';

export default function ScientistCard({ scientist, onNext, onPrev }) {
  const [expanded, setExpanded] = useState(false);

  const handleExpandClick = () => {
    setExpanded(!expanded);
  };

  return (
    <Fade in={true} timeout={500}>
      <Card 
        sx={{ 
          maxWidth: 600, 
          width: '100%',
          mx: 'auto',
          overflow: 'visible',
          position: 'relative',
        }}
      >
        <Box sx={{ position: 'relative' }}>
          <CardMedia
            component="img"
            height="400"
            image={scientist.image}
            alt={scientist.name}
            sx={{
              objectFit: 'cover',
              borderTopLeftRadius: 16,
              borderTopRightRadius: 16,
            }}
          />
          <Box
            sx={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)',
              p: 3,
              pt: 8,
            }}
          >
            <Typography variant="h4" color="white" gutterBottom>
              {scientist.name}
            </Typography>
            <Chip 
              label={scientist.field} 
              color="secondary" 
              size="small"
              sx={{ color: 'white', fontWeight: 500 }}
            />
            <Typography variant="body2" color="rgba(255,255,255,0.8)" sx={{ mt: 1 }}>
              {scientist.years}
            </Typography>
          </Box>
        </Box>

        <CardContent sx={{ p: 3 }}>
          <Box sx={{ display: 'flex', justifyContent: 'center', mb: 2 }}>
            <Button
              onClick={handleExpandClick}
              endIcon={expanded ? <ExpandLess /> : <ExpandMore />}
              variant="outlined"
              color="primary"
              sx={{ minWidth: 140 }}
            >
              {expanded ? 'Read Less' : 'Read More'}
            </Button>
          </Box>

          <Collapse in={expanded} timeout="auto" unmountOnExit>
            <Typography 
              variant="body1" 
              color="text.secondary" 
              sx={{ 
                lineHeight: 1.8,
                textAlign: 'justify',
                mb: 2 
              }}
            >
              {scientist.description}
            </Typography>
          </Collapse>

          <Box 
            sx={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'center',
              mt: 3,
              pt: 2,
              borderTop: '1px solid',
              borderColor: 'divider'
            }}
          >
            <IconButton 
              onClick={onPrev}
              sx={{ 
                bgcolor: 'primary.main', 
                color: 'white',
                '&:hover': { bgcolor: 'primary.dark' },
                width: 48,
                height: 48,
              }}
            >
              <NavigateBefore />
            </IconButton>

            <Typography variant="body2" color="text.secondary">
              {scientist.id} of 10
            </Typography>

            <IconButton 
              onClick={onNext}
              sx={{ 
                bgcolor: 'primary.main', 
                color: 'white',
                '&:hover': { bgcolor: 'primary.dark' },
                width: 48,
                height: 48,
              }}
            >
              <NavigateNext />
            </IconButton>
          </Box>
        </CardContent>
      </Card>
    </Fade>
  );
}