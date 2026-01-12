import React, { useState } from 'react';
import './App.css';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function App() {
  // حالة الإدخال والقيم الصحيحة
  const [name, setName] = useState("");
  const [isValidName, setIsValidName] = useState(null);
  const [pass, setPass] = useState("");
  const [isValidPass, setIsValidPass] = useState(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // regex للتأكد من صحة البيانات
  const NAME_REGEX = /^[a-zA-Z\s]{2,50}$/;
  const PASSWORD_REGEX = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d@$!%*#?&]{8,}$/;

  // التحقق من صحة الاسم
  const validateName = (value) => {
    const isValid = NAME_REGEX.test(value);
    setIsValidName(isValid);
    return isValid;
  };


  // التحقق من صحة كلمة المرور
  const validatePassword = (value) => {
    const isValid = PASSWORD_REGEX.test(value);
    setIsValidPass(isValid);
    return isValid;
  };

  // معالجة إرسال النموذج
  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);

    const isNameValid = validateName(name);
    const isPassValid = validatePassword(pass);

    if (!isNameValid || !isPassValid) {
      // toast للخطأ مع تفاصيل أكثر
      toast.error(
        <div>
          <div className="font-bold">Failed to log in!  </div>
          <div className="text-sm">
            {!isNameValid && "For a name that must be between 2-50 characters (English characters only)"}<br />

            {!isPassValid && "The password must contain at least 8 characters, a letter and a number "}
          </div>
        </div>,
        {
          position: "top-right",
          autoClose: 5000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          className: 'toast-error-custom'
        }
      );
    } else {
      // toast للنجاح مع رسالة ترحيبية
      toast.success(
        <div>
          <div className="font-bold">Logged in successfully!🎉</div>
          <div className="text-sm">welcom you in our word{name} </div>
        </div>,
        {
          position: "top-right",
          autoClose: 3000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          className: 'toast-success-custom'
        }
      );

      // هنا يمكنك إضافة منطق إرسال البيانات إلى الخادم
      console.log('Login Data:', { name, pass });
    }
  };


  return (
    <div className="min-h-screen bg-linear-to-br from-cyan-900 via-blue-800 to-indigo-900 flex justify-center items-center p-4">
      <div className="w-full max-w-md bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl overflow-hidden">

        {/* Header Section */}
        <div className="bg-linear-to-r from-cyan-600 to-blue-600 p-6 text-center">
          <h1 className="text-3xl font-bold text-white mb-2">Log-in</h1>
          <p className="text-cyan-100 text-sm">  Welcome to our special world 🌟 </p>
        </div>

        {/* Form Section */}
        <div className="p-8">
          <form onSubmit={handleSubmit} className="space-y-6">

            {/* Name Input */}
            <div className="space-y-2">

              <label className="block text-gray-700 font-medium mb-1">
                name
              </label>
              <input
                type="text"
                className={`w-full px-4 py-3 rounded-xl border-2 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 ${isValidName === false && name.trim()
                  ? 'border-red-500 bg-red-50'
                  : isValidName === true
                    ? 'border-green-500 bg-green-50'
                    : 'border-gray-300 bg-white'
                  }`}
                placeholder="Enter your name ..."
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  validateName(e.target.value);
                }}
              />
              {isValidName === false && name.trim() && (
                <div className="flex items-center text-red-600 text-sm mt-1">
                  <span>For a name that must be between 2-50 characters long  (English characters only)⚠️</span>

                </div>
              )}
              {isValidName === true && (
                <div className="flex items-center text-green-600 text-sm mt-1">
                  <span>name is valid✅</span>
                </div>
              )}
            </div>

            {/* Password Input */}
            <div className="space-y-2">
              <label className="block text-gray-700 font-medium mb-1">
                password
              </label>
              <input
                type="password"
                className={`w-full px-4 py-3 rounded-xl border-2 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 ${isValidPass === false && pass.trim()
                  ? 'border-red-500 bg-red-50'
                  : isValidPass === true
                    ? 'border-green-500 bg-green-50'
                    : 'border-gray-300 bg-white'
                  }`}
                placeholder="Enter your password"
                value={pass}
                onChange={(e) => {
                  setPass(e.target.value);
                  validatePassword(e.target.value);
                }}
              />
              {isValidPass === false && pass.trim() && (
                <div className="flex items-center text-red-600 text-sm mt-1">
                  <span className="ml-1">⚠️</span>
                  <span>The password must contain at least 8 characters, at least one letter and one number  </span>
                </div>
              )}
              {isValidPass === true && (
                <div className="flex items-center text-green-600 text-sm mt-1">
                  <span className="ml-1">✅</span>
                  <span>  password is valid</span>
                </div>
              )}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-linear-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 text-white font-semibold py-3 px-4 rounded-xl transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98] shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
              disabled={!name.trim() && !pass.trim()}
            >
              login
            </button>

            {/* Additional Links */}
            <div className="text-center pt-4">
              <a href="#" className="text-blue-600 hover:text-blue-800 text-sm transition-colors">
                Forgot password?
              </a>
              <p className="text-gray-600 text-sm mt-2">
                Don't have an account?
                <a href="#" className="text-cyan-600 hover:text-cyan-800 font-medium mr-1">
                  register now
                </a>
              </p>
            </div>
          </form>
        </div>
      </div>

      {/* Toast Container مع إعدادات محسنة */}
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
        limit={3}
      />
    </div>
  );
}

export default App;