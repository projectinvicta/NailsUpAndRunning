import { useState } from "react";
import { Paper, Stack, TextField, InputAdornment, Chip, Box, Typography } from "@mui/material";
import { Search as SearchIcon, CalendarToday as CalendarIcon } from "@mui/icons-material";
import { categories } from "../data/mockTools";

interface SearchFiltersProps {
  onSearch: (query: string) => void;
  onCategoryChange: (category: string) => void;
  onDateChange: (startDate: string, endDate: string) => void;
}

export function SearchFilters({ onSearch, onCategoryChange, onDateChange }: SearchFiltersProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    onSearch(value);
  };

  const handleCategoryChange = (value: string) => {
    setSelectedCategory(value);
    onCategoryChange(value);
  };

  const handleStartDateChange = (value: string) => {
    setStartDate(value);
    onDateChange(value, endDate);
  };

  const handleEndDateChange = (value: string) => {
    setEndDate(value);
    onDateChange(startDate, value);
  };

  return (
    <Paper elevation={3} sx={{ p: 3 }}>
      <Stack spacing={3}>
        {/* Search Bar */}
        <TextField
          fullWidth
          size="small"
          placeholder="Search for tools..."
          value={searchQuery}
          onChange={(e) => handleSearchChange(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon className="text-gray-400" />
              </InputAdornment>
            ),
          }}
        />

        {/* Category Filter */}
        <Box>
          <Typography variant="subtitle2" sx={{ mb: 1.5, fontWeight: 'medium' }}>
            Category
          </Typography>
          <Stack direction="row" flexWrap="wrap" gap={1}>
            {categories.map((category) => (
              <Chip
                key={category.value}
                label={category.label}
                onClick={() => handleCategoryChange(category.value)}
                color={selectedCategory === category.value ? "primary" : "default"}
                variant={selectedCategory === category.value ? "filled" : "outlined"}
                sx={{ 
                  cursor: 'pointer',
                  '&:hover': { 
                    bgcolor: selectedCategory === category.value ? undefined : 'action.hover' 
                  }
                }}
              />
            ))}
          </Stack>
        </Box>

        {/* Date Range */}
        <Stack direction={{ xs: 'column', md: 'row' }} spacing={2}>
          <Box sx={{ flex: 1 }}>
            <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 'medium' }}>
              Start Date
            </Typography>
            <TextField
              id="start-date"
              type="date"
              fullWidth
              size="small"
              value={startDate}
              onChange={(e) => handleStartDateChange(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <CalendarIcon sx={{ fontSize: 18, color: 'text.secondary' }} />
                  </InputAdornment>
                ),
              }}
              InputLabelProps={{
                shrink: true,
              }}
            />
          </Box>

          <Box sx={{ flex: 1 }}>
            <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 'medium' }}>
              End Date (Optional)
            </Typography>
            <TextField
              id="end-date"
              type="date"
              fullWidth
              size="small"
              value={endDate}
              onChange={(e) => handleEndDateChange(e.target.value)}
              inputProps={{
                min: startDate,
              }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <CalendarIcon sx={{ fontSize: 18, color: 'text.secondary' }} />
                  </InputAdornment>
                ),
              }}
              InputLabelProps={{
                shrink: true,
              }}
            />
          </Box>
        </Stack>

        <Typography variant="caption" color="text.secondary" sx={{ mt: 1 }}>
          <strong>Rental Hours:</strong> Pick up after 7:30 AM, return before 9:00 PM
        </Typography>
      </Stack>
    </Paper>
  );
}