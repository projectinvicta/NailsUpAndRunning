import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { AppBar, Toolbar, IconButton, Button, Stack, Box, Container, Paper, Typography, Card, CardContent, CardMedia, CardActions, Chip } from "@mui/material";
import { ArrowBack as ArrowLeftIcon, Add as PlusIcon, Edit as EditIcon, Delete as DeleteIcon } from "@mui/icons-material";
import { Tool } from "../data/mockTools";
import { AddToolModal } from "./AddToolModal";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function MyToolsPage() {
  const [myTools, setMyTools] = useState<Tool[]>([]);
  const navigate = useNavigate();
  useEffect(() => {
    fetch("/api/mytools")
      .then(res => res.json())
      .then(data => setMyTools(data));
  }, []);
  
  /**
   * TODO: fetch from backend
   * e.g: useEffect(() => {
   *   fetch("/api/users/me/tools")
   *     .then(res => res.json())
   *     .then(data => setMyTools(data));
   * }, []);
   */
  // const [myTools, setMyTools] = useState<Tool[]>([
  //   {
  //     id: "user-1",
  //     name: "Electric Sander",
  //     category: "power-tools",
  //     pricePerDay: 18,
  //     location: {
  //       lat: 37.7749,
  //       lng: -122.4194,
  //       address: "Your Location"
  //     },
  //     owner: "You",
  //     image: "https://images.unsplash.com/photo-1572981779307-38b8cabb2407?w=400&h=300&fit=crop",
  //     available: true
  //   }
  // ]);
  const [showAddModal, setShowAddModal] = useState(false);

  const handleAddTool = (newTool: Tool) => {
    fetch("/api/addtool",
      {
        method: "POST",
        body: JSON.stringify(newTool),
        headers: {"Content-Type": "application/json"},
      })
      .then(res => res.json())
      .then(data => {
        setMyTools([...myTools, data]);
      });
  };

  const handleDeleteTool = (toolId: string) => {
    if (confirm("Are you sure you want to remove this tool from your listings?")) {
      /**
       * TODO: fetch from backend
       * e.g: fetch(`/api/tools/${toolId}`, {
       *   method: "DELETE"
       * }).then(() => {
       *   setMyTools(myTools.filter(tool => tool.id !== toolId));
       * });
       */
      fetch(`/api/deletetool?toolId=${toolId}`, {
        method: "DELETE"
      }).then(() => {
        setMyTools(myTools.filter(tool => tool.id !== toolId));
      });
      // setMyTools(myTools.filter(tool => tool.id !== toolId));
    }
  };

  const toggleAvailability = (toolId: string) => {
    /**
     * TODO: fetch from backend
     * e.g: const tool = myTools.find(t => t.id === toolId);
     * fetch(`/api/tools/${toolId}`, {
     *   method: "PATCH",
     *   headers: { "Content-Type": "application/json" },
     *   body: JSON.stringify({ available: !tool.available })
     * }).then(res => res.json())
     *   .then(updatedTool => {
     *     setMyTools(myTools.map(tool =>
     *       tool.id === toolId ? updatedTool : tool
     *     ));
     *   });
     */
    setMyTools(myTools.map(tool =>
      tool.id === toolId ? { ...tool, available: !tool.available } : tool
    ));
  };

  const totalEarnings = myTools.reduce((sum, tool) => sum + tool.pricePerDay, 0) * 5; // Mock: avg 5 days per tool

  return (
    <Stack sx={{ height: '100vh', bgcolor: 'grey.50' }}>
      {/* Header */}
      <AppBar position="static" color="default" elevation={1} sx={{ bgcolor: 'white' }}>
        <Toolbar>
          <Stack direction="row" spacing={2} alignItems="center" sx={{ flexGrow: 1 }}>
            <IconButton onClick={() => navigate("/")}>
              <ArrowLeftIcon />
            </IconButton>
            <Typography variant="h6" fontWeight="semibold">
              My Tools
            </Typography>
          </Stack>
          
          <Button
            variant="contained"
            onClick={() => setShowAddModal(true)}
            startIcon={<PlusIcon />}
            sx={{ bgcolor: '#2563eb', '&:hover': { bgcolor: '#1d4ed8' } }}
          >
            Add Tool
          </Button>
        </Toolbar>
      </AppBar>

      {/* Stats */}
      <Box sx={{ bgcolor: 'white', borderBottom: 1, borderColor: 'divider', py: 2 }}>
        <Container maxWidth="lg">
          <Stack direction={{ xs: 'column', md: 'row' }} spacing={2}>
            <Paper elevation={0} sx={{ flex: 1, bgcolor: 'blue.50', p: 2, borderRadius: 2 }}>
              <Typography variant="caption" color="primary.main" sx={{ mb: 0.5, display: 'block' }}>
                Total Tools Listed
              </Typography>
              <Typography variant="h3" fontWeight="bold" color="primary.dark">
                {myTools.length}
              </Typography>
            </Paper>
            <Paper elevation={0} sx={{ flex: 1, bgcolor: 'success.lighter', p: 2, borderRadius: 2 }}>
              <Typography variant="caption" color="success.dark" sx={{ mb: 0.5, display: 'block' }}>
                Available Tools
              </Typography>
              <Typography variant="h3" fontWeight="bold" color="success.dark">
                {myTools.filter(t => t.available).length}
              </Typography>
            </Paper>
            <Paper elevation={0} sx={{ flex: 1, bgcolor: '#f3e8ff', p: 2, borderRadius: 2 }}>
              <Typography variant="caption" sx={{ color: '#7e22ce', mb: 0.5, display: 'block' }}>
                Estimated Monthly Earnings
              </Typography>
              <Typography variant="h3" fontWeight="bold" sx={{ color: '#6b21a8' }}>
                ${totalEarnings}
              </Typography>
            </Paper>
          </Stack>
        </Container>
      </Box>

      {/* Tools List */}
      <Box sx={{ flex: 1, overflow: 'auto', py: 3 }}>
        <Container maxWidth="lg">
          {myTools.length === 0 ? (
            <Stack alignItems="center" spacing={3} sx={{ py: 8 }}>
              <Typography variant="h6" color="text.secondary">
                You haven't listed any tools yet
              </Typography>
              <Button
                variant="contained"
                onClick={() => setShowAddModal(true)}
                sx={{ bgcolor: '#2563eb', '&:hover': { bgcolor: '#1d4ed8' } }}
              >
                List Your First Tool
              </Button>
            </Stack>
          ) : (
            <Stack 
              direction="row" 
              flexWrap="wrap" 
              gap={2}
              sx={{ 
                display: 'grid',
                gridTemplateColumns: {
                  xs: '1fr',
                  md: 'repeat(2, 1fr)',
                  lg: 'repeat(3, 1fr)'
                }
              }}
            >
              {myTools.map((tool) => (
                <Card key={tool.id} elevation={3}>
                  <Box sx={{ position: 'relative', height: 192, bgcolor: 'grey.200' }}>
                    <CardMedia
                      component="img"
                      height="192"
                      image={tool.image}
                      alt={tool.name}
                      sx={{ objectFit: 'cover' }}
                    />
                    <Chip
                      label={tool.available ? "Available" : "Unavailable"}
                      size="small"
                      color={tool.available ? "success" : "default"}
                      onClick={() => toggleAvailability(tool.id)}
                      sx={{
                        position: 'absolute',
                        top: 8,
                        right: 8,
                        cursor: 'pointer'
                      }}
                    />
                  </Box>

                  <CardContent>
                    <Typography variant="h6" fontWeight="semibold" gutterBottom>
                      {tool.name}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 2, textTransform: 'capitalize' }}>
                      {tool.category.replace("-", " ")}
                    </Typography>

                    <Stack direction="row" alignItems="baseline" spacing={0.5} sx={{ mb: 2 }}>
                      <Typography variant="h4" fontWeight="bold" color="primary.main">
                        ${tool.pricePerDay}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        /day
                      </Typography>
                    </Stack>
                  </CardContent>

                  <CardActions sx={{ p: 2, pt: 0 }}>
                    <Stack direction="row" spacing={1} sx={{ width: '100%' }}>
                      <Button
                        variant="outlined"
                        startIcon={<EditIcon />}
                        sx={{ flex: 1 }}
                        size="small"
                      >
                        Edit
                      </Button>
                      <Button
                        variant="outlined"
                        color="error"
                        onClick={() => handleDeleteTool(tool.id)}
                        startIcon={<DeleteIcon />}
                        sx={{ flex: 1 }}
                        size="small"
                      >
                        Delete
                      </Button>
                    </Stack>
                  </CardActions>
                </Card>
              ))}
            </Stack>
          )}
        </Container>
      </Box>

      {/* Add Tool Modal */}
      <AddToolModal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        onAdd={handleAddTool}
      />
    </Stack>
  );
}