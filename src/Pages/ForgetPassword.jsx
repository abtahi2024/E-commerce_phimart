import React, { useState } from "react";
import { useForm } from "react-hook-form";
import useAuthContext from "../hooks/useAuthContext";
import { useNavigate } from "react-router";

const ForgetPassword = () => {
  const { errorMsg, forgotPassword } = useAuthContext();
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const navigate = useNavigate();
  const onSubmit = async (data) => {
    setLoading(true);
    setMessage("ResetPassword");
    try {
      await forgotPassword(data);
      setMessage("Password reset email sent! Check your inbox.");
      navigate("/ResetPassword");
    } catch (error) {
      setMessage(error, "Something went Wrong!");
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="flex min-h-screen items-center justify-center bg-base-200">
      <div className="card w-full max-w-md bg-base-100 shadow-xl p-6">
        <h2 className="text-xl font-bold mb-4">Forgot Password</h2>

        {errorMsg && <p className="text-red-500">{errorMsg}</p>}
        {message && <p className="text-green-500">{message}</p>}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <input
            type="email"
            placeholder="Enter your email"
            className="input input-bordered w-full"
            {...register("email", { required: "Email is required" })}
          />
          {errors.email && (
            <span className="text-error">{errors.email.message}</span>
          )}

          <button
            type="submit"
            className="btn btn-primary w-full"
            disabled={loading}
          >
            {loading ? "Sending..." : "Send Reset Link"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ForgetPassword;
