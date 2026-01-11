import { Dialog, DialogTitle, DialogContent, DialogActions, Button, IconButton, Stack, Box, Typography, Divider, List, ListItem, ListItemIcon, ListItemText } from "@mui/material";
import { Close as CloseIcon, CalendarToday as CalendarIcon, AccessTime as ClockIcon, LocationOn as MapPinIcon, AttachMoney as DollarSignIcon } from "@mui/icons-material";
import { Tool } from "../data/mockTools";

interface ConfirmationModalProps {
  isOpen: boolean;
  tool: Tool | null;
  startDate: string;
  endDate: string;
  onClose: () => void;
  onConfirm: () => void;
}

export function ConfirmationModal({
  isOpen,
  tool,
  startDate,
  endDate,
  onClose,
  onConfirm
}: ConfirmationModalProps) {
  if (!tool) return null;

  // Calculate number of days
  const days = endDate && startDate
    ? Math.ceil((new Date(endDate).getTime() - new Date(startDate).getTime()) / (1000 * 60 * 60 * 24)) + 1
    : 1;
  
  const totalCost = tool.pricePerDay * days;

  const handleConfirm = () => {
    /**
     * TODO: fetch from backend
     * e.g: fetch("/api/rentals", {
     *   method: "POST",
     *   headers: { "Content-Type": "application/json" },
     *   body: JSON.stringify({
     *     toolId: tool.id,
     *     startDate,
     *     endDate,
     *     totalCost
     *   })
     * }).then(res => res.json())
     *   .then(data => {
     *     onConfirm();
     *   });
     */
    onConfirm();
  };

  return (
    <Dialog open={isOpen} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>
        Confirm Rental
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
        <Stack spacing={2}>
          {/* Tool Details */}
          <Box sx={{ pb: 2, borderBottom: 1, borderColor: 'divider' }}>
            <Typography variant="h6" gutterBottom>
              {tool.name}
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ textTransform: 'capitalize', mb: 0.5 }}>
              {tool.category.replace("-", " ")}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              Owner: {tool.owner}
            </Typography>
          </Box>

          {/* Rental Details */}
          <Stack spacing={2}>
            <Stack direction="row" spacing={2}>
              <CalendarIcon color="primary" fontSize="small" />
              <Box>
                <Typography variant="subtitle2" fontWeight="medium">
                  Rental Period
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {startDate ? new Date(startDate).toLocaleDateString() : "Not selected"}
                  {endDate && ` - ${new Date(endDate).toLocaleDateString()}`}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {days} {days === 1 ? "day" : "days"}
                </Typography>
              </Box>
            </Stack>

            <Stack direction="row" spacing={2}>
              <ClockIcon color="primary" fontSize="small" />
              <Box>
                <Typography variant="subtitle2" fontWeight="medium">
                  Pick-up & Return Hours
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Pick up: After 7:30 AM
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Return: Before 9:00 PM
                </Typography>
              </Box>
            </Stack>

            <Stack direction="row" spacing={2}>
              <MapPinIcon color="primary" fontSize="small" />
              <Box>
                <Typography variant="subtitle2" fontWeight="medium">
                  Location
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {tool.location.address}
                </Typography>
              </Box>
            </Stack>

            <Stack direction="row" spacing={2}>
              <DollarSignIcon color="primary" fontSize="small" />
              <Box>
                <Typography variant="subtitle2" fontWeight="medium">
                  Cost Breakdown
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  ${tool.pricePerDay}/day × {days} {days === 1 ? "day" : "days"}
                </Typography>
              </Box>
            </Stack>
          </Stack>

          {/* Total */}
          <Box sx={{ bgcolor: '#dbeafe', p: 2, borderRadius: 1, mt: 2 }}>
            <Stack direction="row" justifyContent="space-between" alignItems="center">
              <Typography variant="subtitle1" fontWeight="semibold">
                Total Cost
              </Typography>
              <Typography variant="h4" fontWeight="bold" color="primary.main">
                ${totalCost.toFixed(2)}
              </Typography>
            </Stack>
          </Box>

          {/* Agreement */}
          <Box sx={{ bgcolor: 'grey.100', p: 2, borderRadius: 1 }}>
            <Typography variant="caption" color="text.secondary" gutterBottom>
              By confirming this rental, you agree to:
            </Typography>
            <List dense disablePadding>
              <ListItem disablePadding>
                <ListItemIcon sx={{ minWidth: 16 }}>
                  <Typography variant="caption">•</Typography>
                </ListItemIcon>
                <ListItemText 
                  primary="Pick up the tool in good working condition" 
                  primaryTypographyProps={{ variant: 'caption', color: 'text.secondary' }}
                />
              </ListItem>
              <ListItem disablePadding>
                <ListItemIcon sx={{ minWidth: 16 }}>
                  <Typography variant="caption">•</Typography>
                </ListItemIcon>
                <ListItemText 
                  primary="Return the tool in the same condition" 
                  primaryTypographyProps={{ variant: 'caption', color: 'text.secondary' }}
                />
              </ListItem>
              <ListItem disablePadding>
                <ListItemIcon sx={{ minWidth: 16 }}>
                  <Typography variant="caption">•</Typography>
                </ListItemIcon>
                <ListItemText 
                  primary="Adhere to the pick-up and return time windows" 
                  primaryTypographyProps={{ variant: 'caption', color: 'text.secondary' }}
                />
              </ListItem>
              <ListItem disablePadding>
                <ListItemIcon sx={{ minWidth: 16 }}>
                  <Typography variant="caption">•</Typography>
                </ListItemIcon>
                <ListItemText 
                  primary="Pay for any damages beyond normal wear and tear" 
                  primaryTypographyProps={{ variant: 'caption', color: 'text.secondary' }}
                />
              </ListItem>
            </List>
          </Box>
        </Stack>
      </DialogContent>
      
      <DialogActions sx={{ p: 2 }}>
        <Stack direction="row" spacing={2} sx={{ width: '100%' }}>
          <Button onClick={onClose} variant="outlined" sx={{ flex: 1 }}>
            Cancel
          </Button>
          <Button 
            onClick={handleConfirm} 
            variant="contained" 
            sx={{ flex: 1, bgcolor: '#2563eb', '&:hover': { bgcolor: '#1d4ed8' } }}
          >
            Confirm Rental
          </Button>
        </Stack>
      </DialogActions>
    </Dialog>
  );
}