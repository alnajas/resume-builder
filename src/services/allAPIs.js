import commonAPI from "./commonAPI";
import { serverURL } from "./serverURL";

//add resume to server-post-reqbody-called by steps componenet
export const addResumeAPI=async(resumeData)=>{
    return await commonAPI('POST',`${serverURL}/resume`,resumeData)
}
//called by preview
export const addHistoryAPI=async(resumeData)=>{
    return await commonAPI('POST',`${serverURL}/history`,resumeData)
}

//date time
export const getHistoryAPI=async()=>{
    return await commonAPI('GET',`${serverURL}/history`,{})
}

//delete
export const deleteHistoryAPI=async(id)=>{
    return await commonAPI('DELETE',`${serverURL}/history/${id}`,{})
}
//For Edit a resume
//get a particular resume
export const getResumeHistoryAPI=async(id)=>{
    return await commonAPI('GET',`${serverURL}/history/${id}`,{})
}

export const updateResumeAPI=async(id,resumeData)=>{
    return await commonAPI('PUT',`${serverURL}/resume/${id}`,resumeData)
}

// export const updateResumeAPI=async(id,resumeData)=>{
//     return await commonAPI('PUT',`${serverURL}/history/${id}`,resumeData)
// }