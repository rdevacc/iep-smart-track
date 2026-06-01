import { signInWithPopup } from 'firebase/auth';
import { auth, googleProvider } from '../lib/firebase';

export default function LoginPage() {

  const handleLogin = async () => {
    try {

      googleProvider.setCustomParameters({
        prompt: 'select_account'
      });

      await signInWithPopup(
        auth,
        googleProvider
      );

    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center">

      <button
        onClick={handleLogin}
        className="px-6 py-3 bg-blue-600 text-white rounded-lg"
      >
        Login dengan Google
      </button>

    </div>
  );
}