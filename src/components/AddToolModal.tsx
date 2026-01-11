import { useState } from "react";
import { Dialog, DialogTitle, DialogContent, DialogActions, Button, IconButton, TextField, MenuItem, Stack, Box, Typography } from "@mui/material";
import { Close as CloseIcon } from "@mui/icons-material";
import { categories } from "../data/mockTools";

interface AddToolModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (toolData: any) => void;
}

export function AddToolModal({ isOpen, onClose, onAdd }: AddToolModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    category: "hand-tools",
    pricePerDay: "",
    address: "",
    description: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Create tool object
    const newTool = {
      id: Date.now().toString(),
      name: formData.name,
      category: formData.category,
      pricePerDay: parseFloat(formData.pricePerDay),
      location: {
        lat: 37.7749 + (Math.random() - 0.5) * 0.05, // Random nearby location
        lng: -122.4194 + (Math.random() - 0.5) * 0.05,
        address: formData.address
      },
      owner: "You",
      image: "https://images.unsplash.com/photo-1530124566582-a618bc2615dc?w=400&h=300&fit=crop",
      available: true
    };

    onAdd(newTool);
    
    // Reset form
    setFormData({
      name: "",
      category: "hand-tools",
      pricePerDay: "",
      address: "",
      description: ""
    });
    
    onClose();
  };

  return (
    <Dialog open={isOpen} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>
        List a New Tool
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
        <Stack spacing={3} sx={{ pt: 1 }}>
          <TextField
            fullWidth
            label="Tool Name"
            placeholder="e.g., Cordless Drill"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
          />

          <TextField
            fullWidth
            select
            label="Category"
            value={formData.category}
            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
            required
          >
            {categories.filter(c => c.value !== "all").map((category) => (
              <MenuItem key={category.value} value={category.value}>
                {category.label}
              </MenuItem>
            ))}
          </TextField>

          <TextField
            fullWidth
            label="Price per Day ($)"
            type="number"
            inputProps={{ min: 1, step: 0.01 }}
            placeholder="e.g., 15.00"
            value={formData.pricePerDay}
            onChange={(e) => setFormData({ ...formData, pricePerDay: e.target.value })}
            required
          />

          <TextField
            fullWidth
            label="Pickup Address"
            placeholder="e.g., 123 Main St, San Francisco, CA"
            value={formData.address}
            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
            required
          />

          <TextField
            fullWidth
            label="Description (Optional)"
            placeholder="Add any additional details about the tool..."
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            multiline
            rows={3}
          />

          <Box sx={{ bgcolor: '#dbeafe', p: 2, borderRadius: 1 }}>
            <Typography variant="body2" sx={{ color: '#1e3a8a' }}>
              <strong>Reminder:</strong> Renters can pick up tools after 7:30 AM and must return them before 9:00 PM daily.
            </Typography>
          </Box>
        </Stack>
      </DialogContent>
      
      <DialogActions sx={{ p: 2 }}>
        <Stack direction="row" spacing={2} sx={{ width: '100%' }}>
          <Button onClick={onClose} variant="outlined" sx={{ flex: 1 }}>
            Cancel
          </Button>
          <Button 
            onClick={handleSubmit} 
            variant="contained" 
            sx={{ flex: 1, bgcolor: '#2563eb', '&:hover': { bgcolor: '#1d4ed8' } }}
          >
            List Tool
          </Button>
        </Stack>
      </DialogActions>
    </Dialog>
  );
}