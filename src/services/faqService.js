import api from "@/lib/api";
export const faqService = {
    get:()=>api.get('/faq/admin'),
    create:(data)=>api.post('/faq',data),
    edit:({id,data})=>api.put(`/faq/${id}`,data),
    delete:(id)=>api.delete(`/faq/${id}`)
}