import { promptService } from "@/services/promptService";
import { useMutation } from "@tanstack/react-query";
import { useQuery } from "@tanstack/react-query";
export function useSavePrompt(){
     return useMutation({
        mutationFn: promptService.savePrompt,
        onSuccess: (response) => {
          const { message } = handleResponse(response);
          toast.success(message || "Prompt saved successfully!");
        },
        onError: (error) => {
          const message = handleError(error);
          toast.error(message || "Failed to save prompt.");
          console.error("Create Plan failed:", message);
        },
      });
}


export function useGetPrompt(key) {
  return useQuery({
    queryKey: ["prompt", key],
    queryFn: async () => {
      const response = await promptService.getPrompt(key);
      const { data } = handleResponse(response);
      return data;
    },
    enabled: !!key,
    onError: (error) => {
      const message = handleError(error);
      toast.error(message || "Failed to fetch Prompt details.");
      console.error("Get prompt by key failed:", message);
    },
  });
}