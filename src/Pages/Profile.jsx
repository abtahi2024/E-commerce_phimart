import React, { useEffect, useState } from "react";
import ProfileForm from "../components/Deshboard/Profile/ProfileForm";
import { useForm } from "react-hook-form";
import ProfileButtons from "../components/Deshboard/Profile/ProfileButtons";
import PasswordChangeForm from "../components/Deshboard/Profile/PasswordChangeForm";
import useAuthContext from "../hooks/useAuthContext";
import ErrorAlert from "../components/ErrorAlert";

const Profile = () => {
  const [isEditing, setIsEditing] = useState(false);
  const { user, updateUserProfile, changePassword, errorMsg } =
    useAuthContext();
  const {
    register,
    watch,
    handleSubmit,
    setValue,

    formState: { errors, isSubmitting },
  } = useForm();

  useEffect(() => {
    Object.keys(user).forEach((keys) => setValue(keys, user[keys]));
  }, [user, setValue]);

  const onSubmit = async (data) => {
    try {
      // Profile update
      const profilePayload = {
        first_name: data.first_name,
        last_name: data.last_name,
        address: data.address,
        phone_number: data.phone_number,
      };
      await updateUserProfile(profilePayload);
      // Password Change
      if (data.current_passwore && data.new_password) {
        await changePassword({
          current_passwore: data.current_passwore,
          new_password: data.new_password,
        });
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="card w-full max-w-2xl mx-auto bg-gradient-to-b from-indigo-300 to-sky-300 shadow-2xl shadow-gray-700">
      <div className=" card-body">
        {errorMsg && <ErrorAlert error={errorMsg} />}
        <h2 className="card-title text-2xl mb-4">Profile Information</h2>
        <form onSubmit={handleSubmit(onSubmit)}>
          <ProfileForm
            register={register}
            errors={errors}
            isEditing={isEditing}
          />
          <PasswordChangeForm
            errors={errors}
            register={register}
            watch={watch}
            isEditing={isEditing}
          />
          <ProfileButtons
            isEditing={isEditing}
            setIsEditing={setIsEditing}
            isSubmitting={isSubmitting}
          />
        </form>
      </div>
    </div>
  );
};

export default Profile;
