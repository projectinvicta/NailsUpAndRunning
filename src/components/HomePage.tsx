import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { AppBar, Toolbar, IconButton, Button, Stack, Box } from "@mui/material";
import { AccountCircle as UserIcon } from "@mui/icons-material";
import { ToolMap } from "./ToolMap";
import { SearchFilters } from "./SearchFilters";
import { ConfirmationModal } from "./ConfirmationModal";
import { SuccessModal } from "./SuccessModal";
import { mockTools, Tool } from "../data/mockTools";

export function HomePage() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [selectedTool, setSelectedTool] = useState<Tool | null>(null);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  /**
   * TODO: fetch from backend
   * e.g: useEffect(() => {
   *   fetch("/api/tools")
   *     .then(res => res.json())
   *     .then(data => setTools(data));
   * }, []);
   */
  const filteredTools = useMemo(() => {
    return mockTools.filter((tool) => {
      // Filter by search query
      const matchesSearch = tool.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           tool.category.toLowerCase().includes(searchQuery.toLowerCase());

      // Filter by category
      const matchesCategory = selectedCategory === "all" || tool.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  const handleDateChange = (start: string, end: string) => {
    setStartDate(start);
    setEndDate(end);
  };

  const handleToolClick = (tool: Tool) => {
    if (!startDate) {
      alert("Please select a start date first");
      return;
    }
    setSelectedTool(tool);
    setShowConfirmation(true);
  };

  const handleConfirmRental = () => {
    setShowConfirmation(false);
    setShowSuccess(true);
  };

  const handleSuccessClose = () => {
    setShowSuccess(false);
    setSelectedTool(null);
    setStartDate("");
    setEndDate("");
  };

  return (
    <Stack sx={{ height: '100vh' }}>
      {/* Header */}
      <AppBar position="static" color="default" elevation={1} sx={{ bgcolor: 'white' }}>
        <Toolbar>
          <Box sx={{ flexGrow: 1 }}>
            <h1 className="text-2xl">🔧 ToolShare</h1>
          </Box>
          
          <Stack direction="row" spacing={2} alignItems="center">
            <Button
              variant="contained"
              onClick={() => navigate("/my-tools")}
              sx={{ bgcolor: '#2563eb', '&:hover': { bgcolor: '#1d4ed8' } }}
            >
              My Tools
            </Button>
            <IconButton>
              <UserIcon />
            </IconButton>
          </Stack>
        </Toolbar>
      </AppBar>

      {/* Main Content */}
      <Box sx={{ flex: 1, overflow: 'hidden' }}>
        <Stack
          direction={{ xs: 'column', lg: 'row' }}
          spacing={2}
          sx={{ height: '100%', p: 2 }}
        >
          {/* Left Panel - Search & Filters */}
          <Stack
            spacing={2}
            sx={{
              width: { xs: '100%', lg: '33.333%' },
              overflow: 'auto'
            }}
          >
            <SearchFilters
              onSearch={setSearchQuery}
              onCategoryChange={setSelectedCategory}
              onDateChange={handleDateChange}
            />

            {/* Results Count */}
            <Box sx={{ px: 1 }}>
              <p className="text-sm text-gray-600">
                {filteredTools.length} {filteredTools.length === 1 ? "tool" : "tools"} found
                {startDate && ` for ${new Date(startDate).toLocaleDateString()}`}
                {endDate && ` - ${new Date(endDate).toLocaleDateString()}`}
              </p>
            </Box>
          </Stack>

          {/* Right Panel - Map */}
          <Box
            sx={{
              flex: 1,
              minHeight: { xs: '400px', lg: 'auto' }
            }}
          >
            <ToolMap tools={filteredTools} onToolClick={handleToolClick} />
          </Box>
        </Stack>
      </Box>

      {/* Modals */}
      <ConfirmationModal
        isOpen={showConfirmation}
        tool={selectedTool}
        startDate={startDate}
        endDate={endDate}
        onClose={() => setShowConfirmation(false)}
        onConfirm={handleConfirmRental}
      />

      <SuccessModal
        isOpen={showSuccess}
        onClose={handleSuccessClose}
      />
    </Stack>
  );
}