import api from "@/lib/api";

export const promptService ={
    getPrompt:(key)=>{
        return api.get(`/prompt/${key}`)},
    savePrompt:(data)=>{
        return api.post(`/prompt`,data)}
}