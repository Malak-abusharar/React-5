import { Box, InputAdornment, TextField } from "@mui/material";

export default function Add() {
  return (
    <Box component="form" className="border"
    sx={{width:"400px"}}>
         <TextField
         fullWidth={true}
          label="Title"
          sx={{ m: 1 }}
          slotProps={{
            input: {
              startAdornment: <InputAdornment position="start">👉</InputAdornment>,
            },
          }}
          variant="filled"
        />
        <br/>
           <TextField
          label="price"
          fullWidth={true}
          sx={{ m: 1 }}
          slotProps={{
            input: {
              startAdornment: <InputAdornment position="start">$</InputAdornment>,
            },
          }}
          variant="filled"
        />
    </Box>
  )
}
