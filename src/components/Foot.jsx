import React from 'react'
import Box from '@mui/material/Box';
import { IconButton, Stack, Typography } from '@mui/material';
import { BsFacebook, BsInstagram, BsTwitter, BsGithub, BsDribbble } from 'react-icons/bs';

function Foot() {
  return (
    
    
        <Box>
          {/* <h1>Contact Us</h1>
      <h6>abscd@gmail.com</h6>
      <h6>589764285</h6> */}
        <div>
      <Box sx={{backgroundColor:'gray',marginTop:'100px'}}>
      <Box className="w-full">
        <Box className="grid w-full grid-cols-2 gap-8 px-6 py-8 md:grid-cols-4">
          <Box>
            <Typography variant='h4'>Company</Typography>
            <Stack>
                
              <a href="#">About</a>
              <a href="#">Careers</a>
              <a href="#">Brand Center</a>
              <a href="#">Blog</a>
            </Stack>
           
          </Box>
          <div>
            <Typography>help center</Typography>
            <Stack>
              <a href="#">Discord Server</a>
              <a href="#">Twitter</a>
              <a href="#">Facebook</a>
              <a href="#">Contact Us</a>
            </Stack>
          </div>
          <div>
            <Typography>legal</Typography>
            <Stack>
              <a href="#">Privacy Policy</a>
              <a href="#">Licensing</a>
              <a href="#">Terms &amp; Conditions</a>
            </Stack>
          </div>
          <div>
            <Typography>download</Typography>
            <Stack>
              <a href="#">iOS</a>
              <a href="#">Android</a>
              <a href="#">Windows</a>
              <a href="#">MacOS</a>
            </Stack>
          </div>
        </Box>
        <Box
      sx={{
        width: '100%',
        color: 'white',
        px: 4,
        py: 3,
        display: 'flex',
        flexDirection: { xs: 'column', sm: 'row' },
        alignItems: 'center',
        justifyContent: 'space-between',
      }}
    >
      {/* Left Section (optional brand or copyright) */}
      <Box sx={{ fontWeight: 500, mb: { xs: 2, sm: 0 } }}>
        © {new Date().getFullYear()} YourCompany™
      </Box>

      {/* Social Icons */}
      <Stack direction="row" spacing={2} justifyContent="center">
        <IconButton color="inherit" href="#" aria-label="Facebook">
          <BsFacebook />
        </IconButton>
        <IconButton color="inherit" href="#" aria-label="Instagram">
          <BsInstagram />
        </IconButton>
        <IconButton color="inherit" href="#" aria-label="Twitter">
          <BsTwitter />
        </IconButton>
        <IconButton color="inherit" href="#" aria-label="GitHub">
          <BsGithub />
        </IconButton>
        <IconButton color="inherit" href="#" aria-label="Dribbble">
          <BsDribbble />
        </IconButton>
      </Stack>
    </Box>
      </Box>
   </Box>
    </div>
    </Box>
    
  )
}

export default Foot
