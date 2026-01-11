import { Dialog, DialogTitle, DialogContent, DialogActions, Button, IconButton, Stack, Box, Typography, List, ListItem, ListItemIcon, ListItemText } from "@mui/material";
import { Close as CloseIcon } from "@mui/icons-material";

interface IntroModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function IntroModal({ isOpen, onClose }: IntroModalProps) {
  return (
    <Dialog open={isOpen} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>
        Welcome to ToolShare!
        <IconButton
          onClick={onClose}
          sx={{
            position: 'absolute',
            right: 8,
            top: 8,
          }}
        >
          <CloseIcon />
        </IconButton>
      </DialogTitle>
      
      <DialogContent>
        <Stack spacing={3}>
          <Typography color="text.secondary">
            ToolShare is a community platform for renting tools from your neighbors.
          </Typography>
          
          <Box sx={{ bgcolor: 'primary.light', p: 2, borderRadius: 2 }}>
            <Typography variant="subtitle2" fontWeight="semibold" sx={{ mb: 1, color: '#1e3a8a' }}>
              Rental Guidelines:
            </Typography>
            <List dense disablePadding>
              <ListItem disablePadding>
                <ListItemIcon sx={{ minWidth: 24 }}>
                  <Typography color="primary.main">•</Typography>
                </ListItemIcon>
                <ListItemText 
                  primary="Tools are rented on a daily basis" 
                  primaryTypographyProps={{ variant: 'body2', color: '#1e3a8a' }}
                />
              </ListItem>
              <ListItem disablePadding>
                <ListItemIcon sx={{ minWidth: 24 }}>
                  <Typography color="primary.main">•</Typography>
                </ListItemIcon>
                <ListItemText 
                  primary="Pick up tools after 7:30 AM" 
                  primaryTypographyProps={{ variant: 'body2', color: '#1e3a8a' }}
                />
              </ListItem>
              <ListItem disablePadding>
                <ListItemIcon sx={{ minWidth: 24 }}>
                  <Typography color="primary.main">•</Typography>
                </ListItemIcon>
                <ListItemText 
                  primary="Return tools before 9:00 PM" 
                  primaryTypographyProps={{ variant: 'body2', color: '#1e3a8a' }}
                />
              </ListItem>
            </List>
          </Box>
          
          <Typography variant="body2" color="text.secondary">
            Use the search and filters to find the tools you need, or list your own tools to earn extra income!
          </Typography>
        </Stack>
      </DialogContent>
      
      <DialogActions>
        <Button
          onClick={onClose}
          variant="contained"
          fullWidth
          sx={{ m: 2, mt: 0, bgcolor: '#2563eb', '&:hover': { bgcolor: '#1d4ed8' } }}
        >
          Get Started
        </Button>
      </DialogActions>
    </Dialog>
  );
}