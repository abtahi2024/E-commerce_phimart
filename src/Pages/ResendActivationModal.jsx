import React, { useState } from "react";
import useAuthContext from "../hooks/useAuthContext";
import { useForm } from "react-hook-form";

const ResendActivationModal = ({ isOpen, onClose }) => {
  const { resandActivationEmail } = useAuthContext();
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  if (!isOpen) return null;

  const onSubmit = async (data) => {
    setLoading(true);
    setMessage("");
    try {
      const res = await resandActivationEmail(data.email);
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
        <h2 className="text-xl font-bold mb-4">Resend Activation Email</h2>

        {message && (
          <p
            className={
              message.includes("success") ? "text-green-600" : "text-red-600"
            }
          >
            {message}
          </p>
        )}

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
              {loading ? "Sending..." : "Resend Email"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ResendActivationModal;
