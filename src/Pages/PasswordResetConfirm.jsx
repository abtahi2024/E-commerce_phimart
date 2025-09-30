import React, { useState } from "react";
import useAuthContext from "../hooks/useAuthContext";
import { useForm } from "react-hook-form";

const PasswordResetConfirm = ({ isOpen, onClose, uid, token }) => {
  const { resetPasswordChange, errorMsg } = useAuthContext();
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm();
  if (!isOpen) return null;
  const onSubmit = async (data) => {
    setLoading(true);
    setMessage("");
    try {
      const res = await resetPasswordChange({
        uid,
        token,
        new_password: data.new_password,
      });
      if (res.success) {
        setMessage(res.message);
        setTimeout(() => onClose(), 2000);
      }
    } catch (error) {
      setMessage(error);
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="fixed inset-0 bg-base-200 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-2xl w-full max-w-md shadow-xl">
        <h2 className="text-xl font-bold mb-4">Reset Password</h2>

        {errorMsg && <p className="text-red-500">{errorMsg}</p>}
        {message && (
          <p
            className={
              message.includes("successfully")
                ? "text-green-600"
                : "text-red-600"
            }
          >
            {message}
          </p>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* New Password Field with toggle */}
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="New Password"
              className={`input input-bordered w-full ${
                errors?.new_password ? "input-error" : ""
              }`}
              {...register("new_password", {
                required: "New password is required",
              })}
            />
            <button
              type="button"
              className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? "🙈" : "👁️"}
            </button>
          </div>
          {errors.new_password && (
            <span className="text-error">{errors.new_password.message}</span>
          )}

          {/* Confirm Password Field */}
          <div className="relative">
          <input
            type={showPassword?"text":"password"}
            placeholder="Confirm Password"
            className={`input input-bordered w-full ${errors?.confirm_password?"input-error":""}`}
            {...register("confirm_password", {
              required: "Confirm password is required",
              validate: (value) =>
                value === watch("new_password") || "Passwords do not match",
            })}
          />
          <button
            type="button"
            className="absolute  right-2 top-1/2 -translate-y-1/2 text-black"
            onClick={()=>setShowPassword(!showPassword)}
          >
            {showPassword ? "🙈" : "👁️"}
          </button>
          </div>
          {errors.confirm_password && (
            <span className="text-error">
              {errors.confirm_password.message}
            </span>
          )}
          

          <div className="flex justify-end space-x-2">
            <button
              type="button"
              onClick={onClose}
              className="btn btn-outline btn-sm"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-primary btn-sm"
              disabled={loading}
            >
              {loading ? "Resetting..." : "Reset Password"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PasswordResetConfirm;
