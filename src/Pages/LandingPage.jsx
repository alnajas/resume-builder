import React from 'react'
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import swal from 'sweetalert';
import '@fontsource/roboto/300.css';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';
import { Link } from 'react-router-dom';
import { Container, Row, Col } from "react-bootstrap";
import { Box } from '@mui/material';

// import Box from '@mui/material/Box';

function LandingPage() {

  return (
    <div>
      
      <div className="d-flex justify-content-center align-items-center " style={{backgroundImage:"url('https://cdn.pixabay.com/photo/2021/09/15/15/49/resume-6627200_1280.jpg')", height:"500px",width:"100%",backgroundSize:"cover", backgroundRepeat:'no-repeat',backgroundAttachment:'fixed'}}>
        <div  style={{display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.5)',
            width:'400px',height:'200px',boxShadow: '0px 4px 12px rgba(0,0,0,0.2)',border:'1px'}}>
            <div className='text-center'>
                <h3 className='text-dark text-center'>Designed to get Hired</h3>
                <h5 className='text-dark text-center text-muted'>Your skills,Your story,your next job-all in one</h5>
                  <Link to={`./resume`}><Button variant="contained">Make your Resume</Button> 
</Link>

            </div>
        </div>
      </div>
      

       <Container className="my-5">
      <Row className="d-flex justify-content-between align-items-center">
        <h1 className="fw-bold text-center">Tools</h1>
      
        
        <Col md={6}>
          <h3 className="fw-bold ">Resume</h3>
         <p>Create unlimited new resumes and easily edit them afterwards</p>
           <h3 className="fw-bold ">Cover Letters</h3>
         <p>Easy write professional cover Letters</p>

          <h3 className="fw-bold ">Jobs</h3>
          <p>Automatically receive new and relevent job postings</p>

        </Col>
        <Col md={6} className="text-center">
          <img
            src="https://content.wisestep.com/wp-content/uploads/2017/05/modern-resume-1.jpg"
            
            style={{ width: "100%", maxWidth: "400px", borderRadius: "8px", }}
          />
        </Col>
      </Row>
    </Container>

<div style={{backgroundImage:"url('https://cdn.pixabay.com/photo/2017/05/31/11/17/office-2360063_1280.jpg')", height:"500px",width:"100%",backgroundSize:"cover", backgroundRepeat:'no-repeat',backgroundAttachment:'fixed'}}>
  {/* <img src="https://cdn.pixabay.com/photo/2017/05/31/11/17/office-2360063_1280.jpg" alt="" width={'100%'} style={{backgroundAttachment:'fixed',height:'900px'}} /> */}
</div>
<section>
    <h1 className='text-bold text-center'>Testimony</h1>


  <Stack direction="row" spacing={5} sx={{padding:'50px',justifyContent:'space-around',alignItems:'center'}}>
     <Box maxWidth="sm" sx={{textAlign:'center',marginTop:'400px'}} >
    <h3 >Trusted by professionals world wide</h3>
    <p>At LiveCareer, we don't just help you create résumés - we help you land the job. Whether you're a seasoned professional or just starting out, our tools are designed to get results.</p>

<p>In fact, users who used LiveCareer reported getting hired an average of 48 days faster. - Based on a survey of 258 users.
</p>
<p>Join thousands of job-seekers who've fast-tracked their careers with a résumé that truly stands out.
</p>  
</Box>
        <Box>


     <Stack direction="row" spacing={2}>
        <img src="https://i.pinimg.com/originals/2e/3e/fd/2e3efdc0486a8858f9e0471eee3f68e5.jpg" alt="" width={'150px'} />
        <img src="https://i.pinimg.com/originals/2e/3e/fd/2e3efdc0486a8858f9e0471eee3f68e5.jpg" alt="" width={'150px'} />
        <img src="https://i.pinimg.com/originals/2e/3e/fd/2e3efdc0486a8858f9e0471eee3f68e5.jpg" alt="" width={'150px'} />

        <img src="https://i.pinimg.com/originals/2e/3e/fd/2e3efdc0486a8858f9e0471eee3f68e5.jpg" alt="" width={'150px'} />

        
      </Stack>
       <Stack direction="row" spacing={2}>
        <img src="https://i.pinimg.com/originals/2e/3e/fd/2e3efdc0486a8858f9e0471eee3f68e5.jpg" alt="" width={'150px'} />
        <img src="https://i.pinimg.com/originals/2e/3e/fd/2e3efdc0486a8858f9e0471eee3f68e5.jpg" alt="" width={'150px'} />
        <img src="https://i.pinimg.com/originals/2e/3e/fd/2e3efdc0486a8858f9e0471eee3f68e5.jpg" alt="" width={'150px'} />

        <img src="https://i.pinimg.com/originals/2e/3e/fd/2e3efdc0486a8858f9e0471eee3f68e5.jpg" alt="" width={'150px'} />

        
      </Stack>
 <Stack direction="row" spacing={2}>
        <img src="https://i.pinimg.com/originals/2e/3e/fd/2e3efdc0486a8858f9e0471eee3f68e5.jpg" alt="" width={'150px'} />
        <img src="https://i.pinimg.com/originals/2e/3e/fd/2e3efdc0486a8858f9e0471eee3f68e5.jpg" alt="" width={'150px'} />
        <img src="https://i.pinimg.com/originals/2e/3e/fd/2e3efdc0486a8858f9e0471eee3f68e5.jpg" alt="" width={'150px'} />

        <img src="https://i.pinimg.com/originals/2e/3e/fd/2e3efdc0486a8858f9e0471eee3f68e5.jpg" alt="" width={'150px'} />

        
      </Stack>

  </Box>
 
      </Stack>
</section>
    </div>
  )
}

export default LandingPage
