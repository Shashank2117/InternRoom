import { useState } from 'react';
import { motion } from 'framer-motion';

const LoginPage = ({ setCurrentPage, setUserType }) => {
    const [loginType, setLoginType] = useState('student');
    const [isSignup, setIsSignup] = useState(false);

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: ''
    });

    // handle input change
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const { name, email, password } = formData;

        // basic validation
        if (!email || !password || (isSignup && !name)) {
            alert("Please fill all fields");
            return;
        }

        if (isSignup) {
            // SAVE DATA TO LOCAL STORAGE
            const user = {
                name,
                email,
                password,
                type: loginType
            };

            localStorage.setItem(email, JSON.stringify(user));
            alert("Signup successful! Please login.");
            setIsSignup(false);
        } else {
            // LOGIN LOGIC
            const storedUser = JSON.parse(localStorage.getItem(email));

            if (!storedUser) {
                alert("User not found. Please signup first.");
                return;
            }

            if (storedUser.password !== password) {
                alert("Incorrect password");
                return;
            }

            // SUCCESS LOGIN
            setUserType(storedUser.type);
            setCurrentPage(storedUser.type === 'student' ? 'dashboard' : 'company-dashboard');
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 pt-20">
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="max-w-md w-full mx-4"
            >
                <div className="bg-white rounded-2xl shadow-2xl p-8">
                    <h2 className="font-display font-bold text-3xl mb-2 text-center gradient-text">
                        {isSignup ? 'Create Account' : 'Welcome Back'}
                    </h2>


                    <div className="flex mb-6 bg-gray-100 rounded-lg p-1">
                        <button
                            type="button"
                            onClick={() => setLoginType('student')}
                            className={`flex-1 py-2 rounded-lg font-medium transition ${loginType === 'student'
                                    ? 'bg-white shadow text-purple-600'
                                    : 'text-gray-600'
                                }`}
                        >
                            Student
                        </button>

                        <button
                            type="button"
                            onClick={() => setLoginType('company')}
                            className={`flex-1 py-2 rounded-lg font-medium transition ${loginType === 'company'
                                    ? 'bg-white shadow text-purple-600'
                                    : 'text-gray-600'
                                }`}
                        >
                            Recruiter
                        </button>
                    </div>



                    <form onSubmit={handleSubmit} className="space-y-4">

                        {isSignup && (
                            <input
                                name="name"
                                placeholder="Full Name"
                                className="w-full px-4 py-3 border rounded-lg"
                                value={formData.name}
                                onChange={handleChange}
                            />
                        )}

                        <input
                            name="email"
                            type="email"
                            placeholder="Email"
                            className="w-full px-4 py-3 border rounded-lg"
                            value={formData.email}
                            onChange={handleChange}
                        />

                        <input
                            name="password"
                            type="password"
                            placeholder="Password"
                            className="w-full px-4 py-3 border rounded-lg"
                            value={formData.password}
                            onChange={handleChange}
                        />

                        <button
                            type="submit"
                            className="w-full py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg btn-ripple font-semibold"
                        >
                            {isSignup ? 'Sign Up' : 'Log In'}
                        </button>
                    </form>

                    <p className="text-center mt-6">
                        {isSignup ? 'Already have an account?' : "Don't have an account?"}
                        <button
                            onClick={() => setIsSignup(!isSignup)}
                            className="text-purple-600 ml-2"
                        >
                            {isSignup ? 'Sign In' : 'Sign Up'}
                        </button>
                    </p>
                </div>
            </motion.div>
        </div>
    );
};

export default LoginPage;