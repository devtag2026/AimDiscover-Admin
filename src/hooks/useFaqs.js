import { handleResponse } from "@/utils/handleResponse";
import { handleError } from "@/utils/handleError";
import toast from "react-hot-toast";
import { useMutation, useQuery } from "@tanstack/react-query";
import { faqService } from "@/services/faqService";
export function useCreateFaqs (){
return useMutation ({
    mutationFn:faqService.create,
    onSuccess:(response)=>{
        const {message} = handleResponse(response);
        toast.success(message || "Faqs are created successfully");
    },
    onError:(error)=>{
        const message = handleError(error);
        toast.error(message || "Error creating the faq")
        console.error(error || "Error creating faq")
    }
})
}

export function useEditFaqs(){
return useMutation ({
    mutationFn:faqService.edit,
    onSuccess:(response)=>{
        const {message} = handleResponse(response);
        toast.success(message || "Faqs edited successfully");
    },
    onError:(error)=>{
        const message = handleError(error);
        toast.error(message || "Error editing faq")
        console.error(error || "Error editing faq")
    }
})
}

export function useDeleteFaqs(){
return useMutation ({
    mutationFn:faqService.delete,
    onSuccess:(response)=>{
        const {message} = handleResponse(response);
        toast.success(message || "Faqs deletion successfully");
    },
    onError:(error)=>{
        const message = handleError(error);
        toast.error(message || "Error deleting faq")
        console.error(error || "Error deleting faq")
    }
})
}

export function useGetFaqs() {
  return useQuery({
    queryKey: ["faqs"],
    queryFn: faqService.get,        
    onSuccess: (response) => {
      const { message } = handleResponse(response);
      toast.success(message || "Faqs fetched successfully");
    },
    onError: (error) => {
      const message = handleError(error);
      toast.error(message || "Error fetching FAQs");
      console.error(error);
    },
  });
}
