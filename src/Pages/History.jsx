import React, { useEffect, useState } from 'react'
import { FaHistory } from "react-icons/fa";
import Button from '@mui/material/Button';
import { deleteHistoryAPI, getHistoryAPI } from '../services/allAPIs';
import { Box, Paper, Stack } from '@mui/material';
import { MdDelete } from "react-icons/md";
function History() {

  const [resume,setResume]=useState([])
  const getHistory =async()=>{
    try{
      const response=await getHistoryAPI()
      console.log(response);
      setResume(response.data)
      
    }
    catch(err){
      console.log(err);
      
    }
  }

  const deleteHistory= async(id)=>{
    const response=await deleteHistoryAPI(id)
    console.log(response);
    getHistory()
  }
  useEffect(()=>{
    getHistory()
  },[])
  return (
    <Box sx={{overflow:'hidden',p:3,}}>
  
<h1>Download Resume Details</h1>
<div className="row d-flex justify-content-evenly">
  {resume.length>0?
  resume.map((item,index)=>(
 <div className="col" style={{width:'300px'}} key={index}>
<Stack direction={'row'} justifyContent={'space-between'} alignItems={'center'}>
  Review at:{item.formatedDateTime}
 <Button onClick={()=>deleteHistory(item.id)} ><MdDelete className='text-danger text-2xl' />
</Button>
</Stack>
  <Paper>
    <img src={item.imgUrl} alt="" height={'250px'} />
  </Paper>

  </div>
  ))
  :"History not available"}
 
</div>
    </Box>
  )
}

export default History
