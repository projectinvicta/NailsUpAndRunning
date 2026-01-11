import { GoogleSignInButton } from "./GoogleSignInButton";

interface LoginScreenProps {
  onSignIn: () => void;
}

export function LoginScreen({ onSignIn }: LoginScreenProps) {
  const handleGoogleSignIn = () => {
    fetch("/api/auth/google", { method: "POST"})
      .then(res => res.json())
      .then(user => {
        console.log(user);
        onSignIn();
      });
    /**
     * TODO: fetch from backend
     * e.g: fetch("/api/auth/google", { method: "POST" })
     *   .then(res => res.json())
     *   .then(data => {
     *     // Store auth token
     *     localStorage.setItem("authToken", data.token);
     *     onSignIn();
     *   });
     */
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl">
        <div className="text-center mb-8">
          <h1 className="text-4xl mb-2">🔧 ToolShare</h1>
          <p className="text-gray-600">Rent tools from your community</p>
        </div>
        
        <div className="flex justify-center">
          <GoogleSignInButton onSignIn={handleGoogleSignIn} />
        </div>
      </div>
    </div>
  );
}