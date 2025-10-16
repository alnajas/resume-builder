import React, { useState } from 'react'
import Box from '@mui/material/Box';
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import TextareaAutosize from '@mui/material/TextareaAutosize';
import { addResumeAPI } from '../services/allAPIs';
import swal from 'sweetalert';

const steps = ['Basic Information', 'Contact Details', 'Education details','Work Experience','Skills','Review & Submit'];
function Steps({resumeData,setResumeData,setIsFinished}) {
  console.log(resumeData);

  const {personalDetails,educationDetails,workExperience,skills,summary}=resumeData
  const [userSkills,setUserSkills]=useState("")

const suggestions=['React','Angular','Node','Express','MongoDB','JavaScript','HTML','CSS','C++']

  const addSkill=(skill)=>{
    console.log(skill);
    // console.log(userSkills);

    if(resumeData.skills.includes(skill)){
      alert("Skills already added")
    }
    else{
      //new skill added to the array
      setResumeData(data=>({...data,skills:[...data.skills,skill]}))
    }
  }
    const [activeStep, setActiveStep] = React.useState(0);
  const [skipped, setSkipped] = React.useState(new Set());

  const isStepOptional = (step) => {
    return step === 1;
  };

  const isStepSkipped = (step) => {
    return skipped.has(step);
  };

  const handleNext = () => {
    let newSkipped = skipped;
    if (isStepSkipped(activeStep)) {
      newSkipped = new Set(newSkipped.values());
      newSkipped.delete(activeStep);
    }

    setActiveStep((prevActiveStep) => prevActiveStep + 1);
    setSkipped(newSkipped);
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  const handleSkip = () => {
    if (!isStepOptional(activeStep)) {
      // You probably want to guard against something like this,
      // it should never occur unless someone's actively trying to break something.
      throw new Error("You can't skip a step that isn't optional.");
    }

    setActiveStep((prevActiveStep) => prevActiveStep + 1);
    setSkipped((prevSkipped) => {
      const newSkipped = new Set(prevSkipped.values());
      newSkipped.add(activeStep);
      return newSkipped;
    });
  };

  const handleReset = () => {
    setActiveStep(0);
  };
  const renderstep=(step)=>{
    switch(step){
        case 0:return(
            <div className='p-5'>
                <h1>Personal details</h1>
                  <Stack
      component="form"
      sx={{ width: '100%' }}
      spacing={2}
      noValidate
      autoComplete="off"
    >
      <TextField  onChange={e=>setResumeData({...resumeData,personalDetails:{...resumeData.personalDetails,fullName:e.target.value}})}
        hiddenLabel
        id="filled-hidden-label-small"
         placeholder="Full Name"
        variant="standard"
        
      />
      <TextField  onChange={e=>setResumeData({...resumeData,personalDetails:{...resumeData.personalDetails,jobTitle:e.target.value}})}
        hiddenLabel
        id="filled-hidden-label-normal"
         placeholder="Job Title"
        variant="standard"
      />
       <TextField  onChange={e=>setResumeData({...resumeData,personalDetails:{...resumeData.personalDetails,location:e.target.value}})}
        hiddenLabel
        id="filled-hidden-label-normal"
         placeholder="Location"
        variant="standard"
      />
    </Stack>
            </div>
        )
        case 1:return(
            <div className='p-5'>
                <h1>contact details</h1>
                                  <Stack
      component="form"
      sx={{ width: '100%' }}
      spacing={2}
      noValidate
      autoComplete="off"
    >
      <TextField  onChange={e=>setResumeData({...resumeData,personalDetails:{...resumeData.personalDetails,email:e.target.value}})}
        hiddenLabel
        id="filled-hidden-label-small"
        placeholder="Email"
        variant="standard"
       value={resumeData.personalDetails.email}
        
      />
      <TextField  onChange={e=>setResumeData({...resumeData,personalDetails:{...resumeData.personalDetails,phoneNumber:e.target.value}})}
        hiddenLabel
        id="filled-hidden-label-normal"
         placeholder="Phone Number"
        variant="standard"
         value={resumeData.personalDetails.phoneNumber}
      />
       <TextField  onChange={e=>setResumeData({...resumeData,personalDetails:{...resumeData.personalDetails,github:e.target.value}})}
        hiddenLabel
        id="filled-hidden-label-normal"
        placeholder="Github Profile Link"
        variant="standard"
         value={resumeData.personalDetails.github}
      > |</TextField>
      <TextField  onChange={e=>setResumeData({...resumeData,personalDetails:{...resumeData.personalDetails,linkedIn:e.target.value}})}
        hiddenLabel
        id="filled-hidden-label-normal"
         placeholder="LinkedIn Profile Link"
        variant="standard"
         value={resumeData.personalDetails.linkedIn}
      > |</TextField>
      <TextField  onChange={e=>setResumeData({...resumeData,personalDetails:{...resumeData.personalDetails,portfolio:e.target.value}})}
        hiddenLabel
        id="filled-hidden-label-normal"
         placeholder="Portfolio Link"
        variant="standard"
         value={resumeData.personalDetails.portfolio}
      />
    </Stack>
            </div>
        )
          case 2:return(
            <div className='p-5'>
                <h1>Education details</h1>
                                                  <Stack
      component="form"
      sx={{ width: '100%' }}
      spacing={2}
      noValidate
      autoComplete="off"
    >
      <TextField  onChange={e=>setResumeData({...resumeData,educationDetails:{...resumeData.educationDetails,course:e.target.value}})}
        hiddenLabel
        id="filled-hidden-label-small"
         placeholder="Course Name"
        variant="standard"
        value={resumeData.educationDetails.course}
        
      />
      <TextField onChange={e=>setResumeData({...resumeData,educationDetails:{...resumeData.educationDetails,college:e.target.value}})}
        hiddenLabel
        id="filled-hidden-label-normal"
         placeholder="College Name"
        variant="standard"
      />
       <TextField onChange={e=>setResumeData({...resumeData,educationDetails:{...resumeData.educationDetails,university:e.target.value}})}
        hiddenLabel
        id="filled-hidden-label-normal"
        placeholder="University"
        variant="standard"
      />
      <TextField onChange={e=>setResumeData({...resumeData,educationDetails:{...resumeData.educationDetails,passout:e.target.value}})}
        hiddenLabel
        id="filled-hidden-label-normal"
         placeholder="Year of passout"
        variant="standard"
      />
     
    </Stack>
            </div>
        )
          case 3:return(
            <div className='p-5'>
                <h1>Work Experience</h1>
                                                  <Stack
      component="form"
      sx={{ width: '100%' }}
      spacing={2}
      noValidate
      autoComplete="off"
    >
      <TextField onChange={e=>setResumeData({...resumeData,workExperience:{...resumeData.workExperience,jobTitle:e.target.value}})}
        hiddenLabel
        id="filled-hidden-label-small"
        placeholder="Job or internship"
        variant="standard"
        
      />
      <TextField onChange={e=>setResumeData({...resumeData,workExperience:{...resumeData.workExperience,company:e.target.value}})}
        hiddenLabel
        id="filled-hidden-label-normal"
         placeholder="Company Name"
        variant="standard"
      />
      <TextField onChange={e=>setResumeData({...resumeData,workExperience:{...resumeData.workExperience,location:e.target.value}})}
        hiddenLabel
        id="filled-hidden-label-normal"
         placeholder="Location"
        variant="standard"
      />
      <TextField onChange={e=>setResumeData({...resumeData,workExperience:{...resumeData.workExperience,duration:e.target.value}})}
        hiddenLabel
        id="filled-hidden-label-normal"
         placeholder="Duration"
        variant="standard"
      />
    
    </Stack>
            </div>
        )
          case 4:return(
            <div className='p-5'>
                <h1>Skills</h1>
     <Stack
      component="form"
      sx={{ width: '100%',p:5 }}
      spacing={2}
      noValidate
      autoComplete="off"
    >
      <TextField onChange={e=>setUserSkills(e.target.value)}
        hiddenLabel
        id="filled-hidden-label-small"
        placeholder="Skills"
        variant="standard"
        
      />
      <Button onClick={()=>addSkill(userSkills)} variant="contained">Add</Button>
      </Stack>
    <Stack spacing={2} direction="row" flexWrap="wrap" rowGap={2} justifyContent={'center'}>
      {
        suggestions.length>0?
        suggestions.map((item,index)=>(<Button onClick={()=>addSkill(item)} variant="outlined" key={index}>{item}</Button>))
        :""
      }
      
    </Stack>
    
    <Stack sx={{ width: '100%',p:5 }}>
      <Typography varient='h5'>
      Added Skills:{
        skills.length>0?
        skills.map((item,index)=>(<Button   variant="outlined" key={index}>{item}</Button>))
        :""
        
      }
      </Typography>
    </Stack>

            </div>
        )
          case 5:return(
            <div className='p-5'>
                <h1>Summary</h1>
                 <Stack
      component="form"
      sx={{ width: '100%' }}
      spacing={2}
      noValidate
      autoComplete="off"
    >
      
      <TextareaAutosize onChange={e=>setResumeData({...resumeData,summary:e.target.value})}
  aria-label="minimum height"
  minRows={5}
  placeholder="Enter here"
  style={{ width: '100%' }}
/>


      </Stack>
            </div>
        )
         

    }
  }
  const handleAddResume=async()=>{
   

    try{
      const response=await addResumeAPI(resumeData)
      console.log(response);
        swal({
  title: "Resume Added Successfully!",
  text: "You can view it!",
  icon: "success",
  button: "Ok",
});
setIsFinished(true)
    }
    catch(err){
      console.log("error"+err);
      
    }
  }
  return (
    <div>
      <Box sx={{ width: '100%' }}>
      <Stepper activeStep={activeStep}>
        {steps.map((label, index) => {
          const stepProps = {};
          const labelProps = {};
          if (isStepOptional(index)) {
            labelProps.optional = (
              <Typography variant="caption">Optional</Typography>
            );
          }
          if (isStepSkipped(index)) {
            stepProps.completed = false;
          }
          return (
            <Step key={label} {...stepProps}>
              <StepLabel {...labelProps}>{label}</StepLabel>
            </Step>
          );
        })}
      </Stepper>
      {activeStep === steps.length ? (
        <React.Fragment>
          <Typography sx={{ mt: 2, mb: 1 }}>
            All steps completed - you&apos;re finished
          </Typography>
          <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>
            <Box sx={{ flex: '1 1 auto' }} />
            <Button onClick={handleReset}>Reset</Button>
          </Box>
        </React.Fragment>
      ) : (
        <React.Fragment>
          <Typography sx={{ mt: 2, mb: 1 }}>Step {activeStep + 1}</Typography>
          <Box>
            {renderstep(activeStep)}
          </Box>
          <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>
            <Button
              color="inherit"
              disabled={activeStep === 0}
              onClick={handleBack}
              sx={{ mr: 1 }}
            >
              Back
            </Button>
            <Box sx={{ flex: '1 1 auto' }} />
            {isStepOptional(activeStep) && (
              <Button color="inherit" onClick={handleSkip} sx={{ mr: 1 }}>
                Skip
              </Button>
            )}
            
              {activeStep === steps.length - 1 ? <Button onClick={handleAddResume}>Finish</Button> : 
            <Button onClick={handleNext}>Next</Button>}
           
          </Box>
        </React.Fragment>
      )}
    </Box>
    </div>
  )
}

export default Steps
