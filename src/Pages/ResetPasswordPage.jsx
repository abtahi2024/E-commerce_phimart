import { useSearchParams } from "react-router-dom";
import PasswordResetConfirm from "./PasswordResetConfirm";

const ResetPasswordPage = () => {
  const [searchParams] = useSearchParams();
  const uid = searchParams.get("uid");
  const token = searchParams.get("token");

  return (
    <div>
      <PasswordResetConfirm
        isOpen={true}  
        onClose={() => window.location.href = "/login"} 
        uid={uid}
        token={token}
      />
    </div>
  );
};

export default ResetPasswordPage;
