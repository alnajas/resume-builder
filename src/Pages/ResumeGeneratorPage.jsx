import React from 'react'
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { Link } from 'react-router-dom';
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';
const bull = (
  <Box
    component="span"
    sx={{ display: 'inline-block', mx: '2px', transform: 'scale(0.8)' }}
  >
    •
  </Box>
);

function ResumeGeneratorPage() {
  return (
 <Container>
  <div>
    <h3 className='text-center mt-5'>Create a job-Winning Resumes in Minutes</h3>
  </div>
<Row className="d-flex justify-content-center align-items-center mt-5 mx-auto">
          <Col md="auto"style={{boxShadow: '0px 4px 12px rgba(0,0,0,0.2)'}}>   
              <Card sx={{ minWidth: 400, maxWidth:500,  maxHeight:400}}>
      <CardContent>
        <Typography gutterBottom sx={{ color: 'text.secondary',textAlign: 'center', fontSize: 24 }}>
          Add your Information
        </Typography>
     
        <Typography sx={{ color: 'text.secondary',textAlign: 'center', mb: 1.5 }}>Add pre-written examples</Typography>
        <h4 className='text-center text-bold'>Step 1</h4>
      </CardContent>
     
    </Card>
    </Col>
        <Col md="auto" style={{boxShadow: '0px 4px 12px rgba(0,0,0,0.2)'}}>    
        <Card sx={{ minWidth: 400, maxWidth:500, maxHeight:400}}>
      <CardContent>
        <Typography gutterBottom sx={{ color: 'text.secondary',textAlign: 'center', fontSize: 24 }}>
          Download Your Resume
        </Typography>
       
        <Typography sx={{ color: 'text.secondary',textAlign: 'center', mb: 1.5, }}>Download and start applying</Typography>
       <h4 className='text-center text-bold'>Step 2</h4>
      </CardContent>
     
    </Card>
    </Col>
      </Row>
      <div className="d-flex justify-content-center align-items-center " style={{marginTop:'30px'}}>
  <Link  to={'/form'}><Button variant="contained">Let's Start</Button></Link>

</div>
    </Container>  )
}

export default ResumeGeneratorPage
