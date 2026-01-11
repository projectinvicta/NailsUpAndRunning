import { Dialog, DialogContent, DialogActions, Button, IconButton, Stack, Box, Typography, List, ListItem, ListItemIcon, ListItemText } from "@mui/material";
import { CheckCircle as CheckCircleIcon, Close as CloseIcon } from "@mui/icons-material";

interface SuccessModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SuccessModal({ isOpen, onClose }: SuccessModalProps) {
  return (
    <Dialog open={isOpen} onClose={onClose} maxWidth="sm" fullWidth>
      <IconButton
        onClick={onClose}
        sx={{
          position: 'absolute',
          right: 8,
          top: 8,
          zIndex: 1,
        }}
      >
        <CloseIcon />
      </IconButton>
      
      <DialogContent>
        <Stack alignItems="center" spacing={3} sx={{ pt: 2 }}>
          <CheckCircleIcon sx={{ fontSize: 64 }} color="success" />
          
          <Typography variant="h5" fontWeight="semibold">
            Rental Confirmed!
          </Typography>
          
          <Typography color="text.secondary" textAlign="center">
            Your rental request has been submitted. The tool owner will be notified and you'll receive a confirmation email shortly.
          </Typography>

          <Box sx={{ bgcolor: '#dbeafe', p: 2, borderRadius: 2, width: '100%' }}>
            <Typography variant="subtitle2" fontWeight="semibold" sx={{ mb: 1, color: '#1e3a8a' }}>
              Next Steps:
            </Typography>
            <List dense disablePadding>
              <ListItem disablePadding>
                <ListItemIcon sx={{ minWidth: 24 }}>
                  <Typography sx={{ color: '#2563eb' }}>•</Typography>
                </ListItemIcon>
                <ListItemText 
                  primary="Check your email for rental confirmation" 
                  primaryTypographyProps={{ variant: 'body2', color: '#1e40af' }}
                />
              </ListItem>
              <ListItem disablePadding>
                <ListItemIcon sx={{ minWidth: 24 }}>
                  <Typography sx={{ color: '#2563eb' }}>•</Typography>
                </ListItemIcon>
                <ListItemText 
                  primary="Coordinate pickup time with the owner" 
                  primaryTypographyProps={{ variant: 'body2', color: '#1e40af' }}
                />
              </ListItem>
              <ListItem disablePadding>
                <ListItemIcon sx={{ minWidth: 24 }}>
                  <Typography sx={{ color: '#2563eb' }}>•</Typography>
                </ListItemIcon>
                <ListItemText 
                  primary="Bring a valid ID for tool pickup" 
                  primaryTypographyProps={{ variant: 'body2', color: '#1e40af' }}
                />
              </ListItem>
            </List>
          </Box>
        </Stack>
      </DialogContent>
      
      <DialogActions>
        <Button
          onClick={onClose}
          variant="contained"
          fullWidth
          sx={{ m: 2, mt: 0, bgcolor: '#2563eb', '&:hover': { bgcolor: '#1d4ed8' } }}
        >
          Done
        </Button>
      </DialogActions>
    </Dialog>
  );
}