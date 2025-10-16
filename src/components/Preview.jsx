import React from 'react'
import Paper from '@mui/material/Paper';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { Divider, Tooltip } from '@mui/material';
import Button from '@mui/material/Button';
import { FaLocationDot } from "react-icons/fa6";
import { FaPhoneFlip } from "react-icons/fa6";
import { IoIosMail } from "react-icons/io";
import { FaFileDownload } from "react-icons/fa";
import { FaHistory } from "react-icons/fa";
import Edit from './Edit';
import html2canvas from 'html2canvas'
import jsPDF from 'jspdf'
import { addHistoryAPI } from '../services/allAPIs';
import History from '../Pages/History';
import { Link } from 'react-router-dom';


function Preview({ resumeData = {},setResumeData,resumeId,setResumeId }) {
  // console.log(resumeData);
  const {
    personalDetails = {},
    educationDetails = {},
    workExperience = {},
    skills = [],
    summary = "",
  } = resumeData || {};
  //pdf download
  const handleDownload = async () => {
    //get element
    const input = document.getElementById('result')
    console.log(input);
    //convert to canvas
    const canvas = await html2canvas(input, { scale: 2 })
    console.log(canvas);


    //3.convert to imageURL
    const imgUrl = canvas.toDataURL('image/png')
    console.log(imgUrl);
    //4.generate PDF
    const pdf = new jsPDF('p', 'mm', 'a4')
    const pdfWidth = pdf.internal.pageSize.getWidth()
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width
    //image to pdf
    pdf.addImage(imgUrl, 'PNG', 0, 0, pdfWidth, pdfHeight)
    pdf.save('resume.pdf')

    //get current date
    const current = new Date()
    console.log(current);
    const formatedDateTime = `${current.toLocaleDateString()},${current.toLocaleTimeString()}`
    console.log(formatedDateTime);

    try {

      const response = await addHistoryAPI({ ...resumeData, formatedDateTime, imgUrl })
      console.log(response);
      setResumeId(response?.data?.id)
      console.log(response?.data?.id);
      

    }
    catch (err) {
      console.log(err);
    }
  }


  return (
    <div className='mt-5'>
      <Box sx={{
        position: 'absolute', right: '0%', top: '10%'
      }}>
        <Stack spacing={2} direction="row">
          <Tooltip title="Download">
            <Button onClick={handleDownload} variant="text" className='fs-3'><FaFileDownload /></Button> </Tooltip>
<Edit resumeId={resumeId} resumeData={resumeData} setResumeData={setResumeData} />
          <Tooltip title="History">
            <Link to={'/history'}>
              <Button variant="text" className='fs-3'><FaHistory /></Button>
            </Link>
          </Tooltip>

        </Stack>
      </Box>

      <Box

        sx={{
          display: 'flex',
          flexWrap: 'wrap',
          '& > :not(style)': {
            m: 1,
            width: 600,
            padding: 5,
          },
        }}
      >



        <Paper elevation={3} id="result">


          <Typography variant="h4" sx={{ mt: 2 }} align='center' gutterBottom>
            {personalDetails.fullName != "" ? personalDetails.fullName : "FullName"}
          </Typography>
          <Divider></Divider>
          <Typography variant="h5" align='center' gutterBottom>
            {personalDetails.jobTitle != "" ? personalDetails.jobTitle : "Job Title"}

          </Typography>
          <Divider></Divider>

          <Typography variant="subtitle1" align='center' display={'flex'} justifyContent={'space-evenly'} gutterBottom>
            {personalDetails.email || <IoIosMail />}|{personalDetails.phoneNumber || <FaPhoneFlip />}|{personalDetails.location || <FaLocationDot />}
          </Typography>


          <Stack direction={'row'} justifyContent={'center'} spacing={2}>
            <Typography variant="subtitle1" align='center' gutterBottom>
              <a href="#">{personalDetails.github != "" ? personalDetails.github : "Github"}</a> |
            </Typography> <Divider></Divider>
            <Typography variant="subtitle1" align='center' gutterBottom>
              <a href="#">{personalDetails.linkedIn != "" ? personalDetails.linkedIn : "LinkedIn"}</a> |
            </Typography> <Divider></Divider>
            <Typography variant="subtitle1" align='center' gutterBottom>
              <a href="#">{personalDetails.portfolio != "" ? personalDetails.portfolio : "Portfolio"}</a>
            </Typography>
          </Stack>



          <Typography variant="h6" sx={{ mt: 2 }} align='center' textAlign={'justify'} gutterBottom>
            <Divider>Summary </Divider>
            <Typography >
              {typeof summary === "string" ? summary || "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Voluptas repellat quia sunt nulla doloremque saepe odit possimus aliquam blanditiis! Numquam sint ipsa soluta iure officiis nam eos ipsam." : "     Lorem ipsum dolor, sit amet consectetur adipisicing elit. Voluptas repellat quia sunt nulla doloremque saepe odit possimus aliquam blanditiis! Numquam sint ipsa soluta iure officiis nam eos ipsam."}
            </Typography>
          </Typography>

          <Typography variant="h6" sx={{ mt: 2 }} align='center' gutterBottom>
            <Divider>Education</Divider>
          </Typography>
          <Typography variant="subtitle1" align='center' gutterBottom>
            {educationDetails.course != "" ? educationDetails.course : "Course"}
          </Typography>

          <Stack direction={'row'} justifyContent={'center'} spacing={2}>
            <Typography variant="subtitle1" align='center' gutterBottom>
              {educationDetails.college != "" ? educationDetails.college : "College "} |
            </Typography>
            <Typography variant="subtitle1" align='center' gutterBottom>
              {educationDetails.university != "" ? educationDetails.university : "University "} |

            </Typography>
            <Typography variant="subtitle1" align='center' gutterBottom>
              {educationDetails.passout != "" ? educationDetails.passout : " Year "}

            </Typography>
          </Stack>
          <Typography variant="h6" sx={{ mt: 2 }} align='center' gutterBottom>
            <Divider>Professional Experience </Divider>
          </Typography>
          <Typography variant="subtitle1" align='center' gutterBottom>
            {workExperience.jobTitle != "" ? workExperience.jobTitle : "Title"}
          </Typography>
          <Stack direction={'row'} justifyContent={'center'} spacing={2}>
            <Typography variant="subtitle1" align='center' gutterBottom>
              {workExperience.company != "" ? workExperience.company : "Company"} |
            </Typography>
            <Typography variant="subtitle1" align='center' gutterBottom>
              {workExperience.location != "" ? workExperience.location : "Location "} |
            </Typography>
            <Typography variant="subtitle1" align='center' gutterBottom>
              {workExperience.duration != "" ? workExperience.duration : "Duration"}
            </Typography>
          </Stack>
          <Typography variant="h6" sx={{ mt: 2 }} align='center' gutterBottom>
            <Divider> Skills</Divider>
          </Typography>

          <Stack spacing={2} direction="row" flexWrap="wrap" rowGap={2} justifyContent={'center'}>
            {skills.length > 0 ? skills.map((item, index) => (
              <Button key={index} variant="outlined">
                {item}
              </Button>)) : "Not yet added...!"}



          </Stack>


        </Paper>
      </Box>

    </div>

  )
}

export default Preview
