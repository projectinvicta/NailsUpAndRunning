import { Tool } from "../data/mockTools";
import { Box, Paper, Stack, Typography, IconButton, Tooltip } from "@mui/material";
import { LocationOn as LocationOnIcon, Add as AddIcon, Remove as RemoveIcon } from "@mui/icons-material";

interface ToolMapProps {
  tools: Tool[];
  onToolClick?: (tool: Tool) => void;
}

export function ToolMap({ tools, onToolClick }: ToolMapProps) {
  return (
    <Paper 
      elevation={2}
      sx={{ 
        height: '100%', 
        width: '100%', 
        borderRadius: 2,
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      {/* Placeholder Map Background */}
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(135deg, #d1fae5 0%, #dbeafe 50%, #d1fae5 100%)',
        }}
      >
        {/* Grid pattern to simulate map */}
        <Box
          sx={{
            position: 'absolute',
            inset: 0,
            opacity: 0.1,
            backgroundImage: `
              linear-gradient(to right, #666 1px, transparent 1px),
              linear-gradient(to bottom, #666 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px'
          }}
        />
      </Box>

      {/* Map Title */}
      <Paper 
        elevation={3}
        sx={{ 
          position: 'absolute', 
          top: 16, 
          left: 16, 
          px: 2, 
          py: 1.5,
          zIndex: 10 
        }}
      >
        <Typography variant="subtitle1" fontWeight="semibold" color="text.primary">
          San Francisco Area
        </Typography>
        <Typography variant="caption" color="text.secondary">
          {tools.length} tools nearby
        </Typography>
      </Paper>

      {/* Tool Markers */}
      <Box sx={{ position: 'absolute', inset: 0, p: 4 }}>
        {tools.slice(0, 10).map((tool, index) => {
          // Distribute tools across the map area
          const left = 15 + (index % 3) * 30 + (Math.random() * 10);
          const top = 20 + Math.floor(index / 3) * 25 + (Math.random() * 10);
          
          return (
            <Tooltip
              key={tool.id}
              title={
                <Stack spacing={0.5}>
                  <Typography variant="subtitle2" fontWeight="semibold">
                    {tool.name}
                  </Typography>
                  <Typography variant="caption">
                    ${tool.pricePerDay}/day
                  </Typography>
                  <Typography variant="caption" color="grey.300">
                    {tool.location.address}
                  </Typography>
                  <Typography variant="caption" color="primary.light" sx={{ mt: 0.5 }}>
                    Click to view details
                  </Typography>
                </Stack>
              }
              arrow
              placement="top"
            >
              <IconButton
                sx={{
                  position: 'absolute',
                  left: `${left}%`,
                  top: `${top}%`,
                  p: 0,
                  '&:hover': {
                    transform: 'scale(1.1)',
                    transition: 'transform 0.2s'
                  }
                }}
                onClick={() => onToolClick?.(tool)}
              >
                <LocationOnIcon 
                  sx={{ 
                    fontSize: 40,
                    color: '#ef4444',
                    filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.3))'
                  }}
                />
              </IconButton>
            </Tooltip>
          );
        })}
      </Box>

      {/* Map Controls */}
      <Stack 
        spacing={1}
        sx={{ 
          position: 'absolute', 
          bottom: 16, 
          right: 16,
          zIndex: 10 
        }}
      >
        <Paper elevation={3}>
          <IconButton size="small" sx={{ p: 1 }}>
            <AddIcon />
          </IconButton>
        </Paper>
        <Paper elevation={3}>
          <IconButton size="small" sx={{ p: 1 }}>
            <RemoveIcon />
          </IconButton>
        </Paper>
      </Stack>
    </Paper>
  );
}