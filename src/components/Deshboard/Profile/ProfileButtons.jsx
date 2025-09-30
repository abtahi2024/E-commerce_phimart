import React from "react";

const ProfileButtons = ({ isEditing, isSubmitting, setIsEditing }) => {
  return (
    <div className="flex justify-center pt-4">
      {isEditing ? (
        <div className=" space-x-4">
          <button
            type="submit"
            className="btn btn-primary px-8"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Saveing" : "Save Changes"}
          </button>
          <button
            type="button"
            className="btn hover:btn-error hover:text-white"
            onClick={() => setIsEditing(false)}
          >
            Cancel
          </button>
        </div>
      ) : (
        <button
          type="button"
          className="btn btn-primary px-8"
          onClick={() => setIsEditing(true)}
        >
          Edit Profile
        </button>
      )}
    </div>
  );
};
export default ProfileButtons;
