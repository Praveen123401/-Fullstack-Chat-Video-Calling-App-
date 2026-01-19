import { useMutation, useQueryClient } from "@tanstack/react-query";
import { signup } from "../lib/api";
import { useNavigate } from "react-router";
import toast from "react-hot-toast";

const useSignUp = () => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const { mutate, isPending, error } = useMutation({
    mutationFn: signup,
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["authUser"] });
      
      // Show verification message if included in response
      if (data?.message && data.message.includes("verification")) {
        toast.success("Account created! Please check your email to verify your account.", {
          duration: 5000,
        });
        // Redirect to verify email page after 2 seconds
        setTimeout(() => {
          navigate("/verify-email");
        }, 2000);
      }
    },
  });

  return { isPending, error, signupMutation: mutate };
};
export default useSignUp;
