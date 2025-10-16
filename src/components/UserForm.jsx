import React, { useState } from 'react'
import Stack from '@mui/material/Stack';
import { Box, Tooltip} from '@mui/material';
import Steps from './Steps';
import Preview from './Preview';
import { FaFileDownload } from "react-icons/fa";

import { FaHistory } from "react-icons/fa";
import Button from '@mui/material/Button';
import Edit from './Edit';
function UserForm() {
  const [resumeData,setResumeData]=useState({
    personalDetails:{
      fullName:"",
      jobTitle:"",
      location:"",
      email:"",
      phoneNumber:"",
      github:"",
      linkedIn:"",
      portfolio:""

    },
    educationDetails:{
      course:"",
      college:"",
      university:"",
      passout:""
    },
    workExperience:{
      jobTitle:"",
      company:"",
      location:"",
      duration:"",
    },
    skills:[],
    summary:""
  })

  const [isFinished,setIsFinished]=useState(false)
  //to get resume id for edit
  const [resumeId,setResumeId]=useState('')
  return (
    <div>
          
<Stack direction="row"
  spacing={2}
  sx={{
    justifyContent: "space-around",
    alignItems: "center",
  }}>
  {isFinished ?
<Box sx={{
    justifyContent: "space-around",
    alignItems: "center",
  }}>
  <Preview resumeData={resumeData} 
 setResumeData={setResumeData} resumeId={resumeId} setResumeId={setResumeId} />
</Box>
  :<Stack direction="row"
  spacing={2}
  sx={{
    justifyContent: "space-around",
    alignItems: "center",
  }}>
    <Box>
<Steps resumeData={resumeData}
 setResumeData={setResumeData} setIsFinished={setIsFinished}/>
</Box>
<Box>
  <Preview resumeData={resumeData} 
 setResumeData={setResumeData} resumeId={resumeId}
    setResumeId={setResumeId}  />
</Box>

  </Stack>

}

</Stack>
    </div>
  )
}

export default UserForm
