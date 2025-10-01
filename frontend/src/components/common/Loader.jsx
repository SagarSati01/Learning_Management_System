// components/common/Loader.jsx
import { Loader2 } from "lucide-react";

const Loader = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50 dark:bg-gray-900">
      <Loader2 className="w-12 h-12 text-indigo-600 dark:text-indigo-400 animate-spin" />
      <p className="text-gray-700 dark:text-gray-300 text-lg font-medium">
        Checking authentication...
      </p>
    </div>
  );
};

export default Loader;
