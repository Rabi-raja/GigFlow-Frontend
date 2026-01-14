import React from 'react'
import axios from 'axios';
import { Formik } from 'formik';
import * as Yup from 'yup';
import { Link, Navigate } from 'react-router-dom';
import {useNavigate} from 'react-router-dom';
import { toast, ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import {useContext} from 'react' 
import { GigFlowContext } from '../assets/Context.jsx'
import { HiOutlineMail } from 'react-icons/hi'
import { HiLockClosed } from 'react-icons/hi'
import PageLayout from '../components/PageLayout.jsx';


const validationSchema = Yup.object().shape({
  email: Yup.string().email('Invalid email').required('Email is Required'),
  password: Yup.string().min(6, 'Password must be at least 6 characters').required('Password is Required'),
});

const Login = () => {

  const {setUserId} = useContext(GigFlowContext)
  const navigate = useNavigate()


  return (
    <PageLayout>
     <div className="min-h-screen bg-gradient-to-tr from-blue-400 via-purple-500 to-pink-500 flex items-center justify-center p-6">
      
      <div className="bg-white bg-opacity-90 backdrop-blur-md rounded-3xl shadow-xl max-w-md w-full p-10">
        <div className="flex flex-col items-center mb-8">
          <div className="py-2 text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-700 animate-pulse select-none cursor-default">
            GigFlow
          </div>
          <p className="mt-2 text-gray-600 text-center">Welcome back! Please login to your account.</p>
        </div>

        <Formik
          initialValues={{ email: '', password: '' }}
          validationSchema={validationSchema}
          onSubmit={async (values, { setSubmitting, resetForm }) => {
            try {
              const response = await axios.post('http://localhost:8000/api/auth/login', values,
                { withCredentials: true }
              )
               const data= response.data;

               if(data.token && data.data)
               {
                localStorage.setItem('token', data.token)
                setUserId(data.data._id)
                navigate('/gig-list')
  
              }
                else
                  toast.error('Login failed')

               }
catch(error)
{
  console.error("Login error", error)
  toast.error("login error, please try again")
}
finally{
  setSubmitting(false)
}
              
          }}
        >
          {({
            values,
            errors,
            touched,
            handleChange,
            handleBlur,
            handleSubmit,
            isSubmitting,
          }) => (
            <form onSubmit={handleSubmit} className="space-y-6">

              
              <div className='relative'>
                <HiOutlineMail className="absolute left-3 top-3 text-gray-400" size={20} />
                <input
                  type="email"
                  name="email"
                  placeholder='Enter your email'
                  onChange={handleChange}
                  onBlur={handleBlur}
                  value={values.email}
                   className={`pl-10 w-full py-3 rounded-lg border ${
                    errors.email && touched.email ? 'border-red-500' : 'border-gray-300'
                  } focus:outline-none focus:ring-2 focus:ring-purple-600 transition`}
                />
                {errors.email && touched.email && (
                  <p className="text-red-600 text-sm mt-1">{errors.email}</p>
                )}
              </div>

              
               <div className="relative">
                <HiLockClosed className="absolute left-3 top-3 text-gray-400" size={20} />
                <input
                  type="password"
                  name="password"
                  placeholder='Password'
                  onChange={handleChange}
                  onBlur={handleBlur}
                  value={values.password}
                 className={`pl-10 w-full py-3 rounded-lg border ${
                    errors.password && touched.password ? 'border-red-500' : 'border-gray-300'
                  } focus:outline-none focus:ring-2 focus:ring-purple-600 transition`}
                />
                {errors.password && touched.password && (
                  <p className="text-red-600 text-sm mt-1">{errors.password}</p>
                )}
                  <Link to="/forgot-password" className="block mt-2 text-sm text-purple-600 hover:underline text-right">
                  Forgot password?
                </Link>
              </div>

             
              <button
                type="submit"
                disabled={isSubmitting}
               className="w-full bg-purple-600 hover:bg-purple-700 active:bg-purple-800 text-white font-bold py-3 rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? "Logging in..." : "Submit"}
              </button>

            </form>
          )}
        </Formik>

        <div className='mt-6 text-center text-gray-700'>
          Don't have an account?{" "}
          <Link to='/register' className='text-purple-600 hover:underline'>
            Sign Up
          </Link>
        </div>
      </div>
<ToastContainer />
    </div>
    </PageLayout>
  )
}

export default Login;
