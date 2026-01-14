import React from 'react'

import { Formik } from 'formik';
import * as Yup from 'yup';
import { HiUser } from 'react-icons/hi'
import { HiOutlineMail } from 'react-icons/hi'
import { HiLockClosed } from 'react-icons/hi'
import { Link, useNavigate } from 'react-router-dom';
import PageLayout from '../components/PageLayout';

const validationSchema = Yup.object().shape({
  name: Yup.string()
    .required('Name is required')
    .min(2, 'Name must be at least 2 characters')
    .max(50, 'Name must be less than 50 characters')
    .matches(/^[aA-zZ\s]+$/, 'Only alphabets are allowed'),
  email: Yup.string().email('Invalid email').required('Email is required'),
  password: Yup.string().min(6, 'Password must be at least 6 characters').required('Password is required'),

});

const Register = () => {
  const navigate= useNavigate()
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
          initialValues={{ name: '', email: '', password: '' }}
          validationSchema={validationSchema}
          onSubmit={async (values, { setSubmitting, resetForm }) => {
            try {
              const response = await fetch('http://localhost:8000/api/auth/register', {
                method: 'POST',
                headers: {
                  'Content-Type': 'application/json',
                },
                body: JSON.stringify(values),
              });

              const data = await response.json();

              if (response.ok) {
                alert("Registration Successful! Welcome " + data.data.name);
                resetForm();
                navigate("/login")
              } else {
                alert("Registration failed: " + data.message);
              }
            } catch (error) {
              alert("Error: " + error.message);
            } finally {
              setSubmitting(false);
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
            handleReset,
          }) => (
            <form onSubmit={handleSubmit}className='space-y-6' >

              <div className="relative">
                <HiUser className="absolute left-3 top-3 text-gray-400" size={20} />
                <input
                  type="text"
                  name="name"
                  placeholder="Enter User Name."
                  onChange={handleChange}
                  onBlur={handleBlur}
                  value={values.name}
                 className={`pl-10 w-full py-3 rounded-lg border ${
                    errors.name && touched.name ? 'border-red-500' : 'border-gray-300'
                  } focus:outline-none focus:ring-2 focus:ring-purple-600 transition`}
                />
                {errors.name && touched.name && (
                  <p className="text-red-600 text-sm mt-1">{errors.name}</p>
                )}
              </div>

             
              <div className="relative">
                <HiOutlineMail className="absolute left-3 top-3 text-gray-400" size={20} />
                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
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
                  placeholder="Password"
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
                
               
              </div>

              
             
           
              <div className="flex flex-col gap-4">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-purple-600 hover:bg-purple-700 active:bg-purple-800 text-white font-bold py-3 rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Submit
                </button>

                <button
                  type="button"
                  onClick={handleReset}
                  className="w-full bg-gray-300 text-gray-700 py-3 rounded-lg text-xl font-semibold hover:bg-gray-400 transition"
                >
                  Reset
                </button>
              </div>
            </form>
          )}
        </Formik>

        <div className="mt-6 text-center text-gray-700">
          Already have an account?{" "}
          <Link to="/login" className="text-purple-600 hover:underline">
            Login
          </Link>
        </div>
      </div>
    </div>
    </PageLayout>
  );
};

export default Register;
