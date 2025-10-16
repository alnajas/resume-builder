import React, { useEffect } from 'react'
import Button from '@mui/material/Button';
import Tooltip from '@mui/material/Tooltip';
import { MdEditDocument } from "react-icons/md";
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import { getResumeHistoryAPI, updateResumeAPI } from '../services/allAPIs';
import { useState } from 'react';
import { IoIosCloseCircle } from "react-icons/io";
import { IconButton, TextareaAutosize } from '@mui/material';
import { MdClose } from "react-icons/md";


const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 700,
  maxHeight: '80vh',
  overflowY: 'auto',
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,

};

function Edit({ resumeId, resumeData, setResumeData }) {
  // console.log(resumeId);
  const [resumeHistory, setResumeHistory] = useState({})
  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const getAResume = async (id) => {
    try {
      const response = await getResumeHistoryAPI(id);
      console.log(response.data);
      setResumeHistory(response.data);
    } catch (err) {
      console.log("Error fetching resume:", err);
    }
  };

  useEffect(() => {

    getAResume(resumeId);

  }, [resumeId]);

  const [userSkills, setUserSkills] = useState("")

  const suggestions = ['React', 'Angular', 'Node', 'Express', 'MongoDB', 'JavaScript', 'HTML', 'CSS', 'C++']

  const addSkill = (skill) => {
    console.log(skill);
    // console.log(userSkills);

    if (resumeHistory.skills.includes(skill)) {
      alert("Skills already added")
    }
    else {
      //new skill added to the array
      setResumeHistory({ ...resumeHistory, skills: [...resumeHistory.skills, skill] })
    }
  }
  const removeSkills = (skill) => {
    setResumeHistory({
      ...resumeHistory,
      skills: resumeHistory.skills.filter(item => item !== skill)
    });
  };
  const updateResume = async () => {
  try {
  
      const response = await updateResumeAPI(resumeId, resumeHistory)
      console.log(response);
      setResumeData(response.data)
      handleClose()


    }catch (err) {
    console.log(err);

  }
  }
  

  return (
    <div>
      <Tooltip title="Edit">
        <Button variant="text" onClick={handleOpen} className='fs-3'><MdEditDocument /></Button>
      </Tooltip>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <div className='p-5'>
            <h5>Personal details</h5>
            <Stack
              component="form"
              sx={{ width: '100%' }}
              spacing={2}
              noValidate
              autoComplete="off"
            >
              <TextField
                hiddenLabel
                id="filled-hidden-label-small"
                placeholder="Full Name"
                variant="standard"
                value={resumeHistory?.personalDetails?.fullName}
                onChange={e => setResumeHistory({ ...resumeHistory, personalDetails: { ...resumeHistory.personalDetails, fullName: e.target.value } })}

              ></TextField>
              <TextField
                hiddenLabel
                id="filled-hidden-label-normal"
                placeholder="Job Title"
                variant="standard"
                value={resumeHistory?.personalDetails?.jobTitle}
                onChange={e => setResumeHistory({ ...resumeHistory, personalDetails: { ...resumeHistory.personalDetails, jobTitle: e.target.value } })}

              />
              <TextField
                hiddenLabel
                id="filled-hidden-label-normal"
                placeholder="Location"
                variant="standard"
                value={resumeHistory?.personalDetails?.location}
                onChange={e => setResumeHistory({ ...resumeHistory, personalDetails: { ...resumeHistory.personalDetails, location: e.target.value } })}

              />
            </Stack>
          </div>
          <div className='p-5'>
            <h5>contact details</h5>
            <Stack
              component="form"
              sx={{ width: '100%' }}
              spacing={2}
              noValidate
              autoComplete="off"
            >
              <TextField
                hiddenLabel
                id="filled-hidden-label-small"
                placeholder="Email"
                variant="standard"
                value={resumeHistory?.personalDetails?.email}
                onChange={e => setResumeHistory({ ...resumeHistory, personalDetails: { ...resumeHistory.personalDetails, email: e.target.value } })}

              />
              <TextField
                hiddenLabel
                id="filled-hidden-label-normal"
                placeholder="Phone Number"
                variant="standard"
                value={resumeHistory?.personalDetails?.phoneNumber}
                onChange={e => setResumeHistory({ ...resumeHistory, personalDetails: { ...resumeHistory.personalDetails, phoneNumber: e.target.value } })}

              />
              <TextField
                hiddenLabel
                id="filled-hidden-label-normal"
                placeholder="Github Profile Link"
                variant="standard"
                value={resumeHistory?.personalDetails?.github}
                onChange={e => setResumeHistory({ ...resumeHistory, personalDetails: { ...resumeHistory.personalDetails, github: e.target.value } })}

              />
              <TextField
                hiddenLabel
                id="filled-hidden-label-normal"
                placeholder="LinkedIn Profile Link"
                variant="standard"
                value={resumeHistory?.personalDetails?.linkedIn}
                onChange={e => setResumeHistory({ ...resumeHistory, personalDetails: { ...resumeHistory.personalDetails, linkedIn: e.target.value } })}

              />
              <TextField
                hiddenLabel
                id="filled-hidden-label-normal"
                placeholder="Portfolio Link"
                variant="standard"
                value={resumeHistory?.personalDetails?.portfolio}
                onChange={e => setResumeHistory({ ...resumeHistory, personalDetails: { ...resumeHistory.personalDetails, portfolio: e.target.value } })}

              />
            </Stack>
          </div>
          <div className='p-5'>
            <h5>Education details</h5>
            <Stack
              component="form"
              sx={{ width: '100%' }}
              spacing={2}
              noValidate
              autoComplete="off"
            >
              <TextField
                hiddenLabel
                id="filled-hidden-label-small"
                placeholder="Course Name"
                variant="standard"
                value={resumeHistory?.educationDetails?.course}
                onChange={e => setResumeHistory({ ...resumeHistory, educationDetails: { ...resumeHistory.educationDetails, course: e.target.value } })}

              />
              <TextField
                hiddenLabel
                id="filled-hidden-label-normal"
                placeholder="College Name"
                variant="standard"
                value={resumeHistory?.educationDetails?.college}
                onChange={e => setResumeHistory({ ...resumeHistory, educationDetails: { ...resumeHistory.educationDetails, college: e.target.value } })}

              />
              <TextField
                hiddenLabel
                id="filled-hidden-label-normal"
                placeholder="University"
                variant="standard"
                value={resumeHistory?.educationDetails?.university}
                onChange={e => setResumeHistory({ ...resumeHistory, educationDetails: { ...resumeHistory.educationDetails, university: e.target.value } })}

              />
              <TextField
                hiddenLabel
                id="filled-hidden-label-normal"
                placeholder="Year of passout"
                variant="standard"
                value={resumeHistory?.educationDetails?.passout}
                onChange={e => setResumeHistory({ ...resumeHistory, educationDetails: { ...resumeHistory.educationDetails, passout: e.target.value } })}

              />

            </Stack>
          </div>
          <div className='p-5'>
            <h5>Work Experience</h5>
            <Stack
              component="form"
              sx={{ width: '100%' }}
              spacing={2}
              noValidate
              autoComplete="off"
            >
              <TextField
                hiddenLabel
                id="filled-hidden-label-small"
                placeholder="Job or internship"
                variant="standard"
                value={resumeHistory?.workExperience?.college}
                onChange={e => setResumeHistory({ ...resumeHistory, workExperience: { ...resumeHistory.workExperience, jobTitle: e.target.value } })}

              />
              <TextField
                hiddenLabel
                id="filled-hidden-label-normal"
                placeholder="Company Name"
                variant="standard"
                value={resumeHistory?.workExperience?.company}
                onChange={e => setResumeHistory({ ...resumeHistory, workExperience: { ...resumeHistory.workExperience, company: e.target.value } })}

              />
              <TextField
                hiddenLabel
                id="filled-hidden-label-normal"
                placeholder="Location"
                variant="standard"
                value={resumeHistory?.workExperience?.location}
                onChange={e => setResumeHistory({ ...resumeHistory, workExperience: { ...resumeHistory.workExperience, location: e.target.value } })}

              />
              <TextField
                hiddenLabel
                id="filled-hidden-label-normal"
                placeholder="Duration"
                variant="standard"
                onChange={e => setResumeHistory({ ...resumeHistory, workExperience: { ...resumeHistory.workExperience, duration: e.target.value } })}

              />

            </Stack>
          </div>
          <div className='p-5'>
            <h1>Skills</h1>
            <Stack
              component="form"
              sx={{ width: '100%', p: 5 }}
              spacing={2}
              noValidate
              autoComplete="off"
            >
              <TextField onChange={e => setUserSkills(e.target.value)}
                hiddenLabel
                id="filled-hidden-label-small"
                placeholder="Skills"
                variant="standard"

              />
              <Button onClick={() => addSkill(userSkills)} variant="contained">Add</Button>
            </Stack>
            <Stack spacing={2} direction="row" flexWrap="wrap" rowGap={2} justifyContent={'center'}>
              {
                suggestions.length > 0 ?
                  suggestions.map((item, index) => (<Button onClick={() => addSkill(item)} variant="outlined" key={index}>{item}</Button>))
                  : ""
              }

            </Stack>

            <Stack sx={{ width: '100%', p: 3 }}>
              <Typography variant='subtitle1' gutterBottom>
                Added Skills:
              </Typography>

              <Stack direction="row" flexWrap="wrap" gap={1}>
                {resumeHistory?.skills?.length > 0 ? (
                  resumeHistory.skills.map((item, index) => (
                    <Button
                      key={index}
                      variant="outlined"
                      size="small"
                      sx={{
                        textTransform: 'none',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 0.5,
                        borderRadius: '20px',
                        paddingRight: '6px',
                      }}
                    >
                      {item}
                      <IconButton
                        size="small"
                        color="error"
                        onClick={() => removeSkills(item)}
                        sx={{
                          padding: 1,
                          '&:hover': { backgroundColor: 'transparent' },
                        }}
                      >
                        <IoIosCloseCircle size={16} />


                      </IconButton>
                    </Button>
                  ))
                ) : (
                  <Typography variant="body2" color="text.secondary">
                    No skills added yet
                  </Typography>
                )}
              </Stack>
            </Stack>


          </div>

        

          <div className='p-5'>
                <h1>Summary</h1>
                 <Stack
      component="form"
      sx={{ width: '100%' }}
      spacing={2}
      noValidate
      autoComplete="off"
    >
      
      <TextareaAutosize onChange={e=>setResumeData({...resumeData,summary:{...resumeData,summary:e.target.value}})}
  aria-label="minimum height"
  minRows={5}
  placeholder="Enter here"
  style={{ width: '100%' }}
/>
      </Stack>
            </div>

              <div className='text-center'>
            <Button variant="contained" onClick={updateResume}>Update</Button>
          </div>
        </Box>
      </Modal>

    </div>
  )
}

export default Edit
