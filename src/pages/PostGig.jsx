import React from 'react';
import { Formik } from 'formik';
import * as Yup from 'yup';
import axios from 'axios';
import { HiClipboardList} from 'react-icons/hi';
import { useNavigate } from 'react-router-dom';
import { HiCurrencyDollar } from 'react-icons/hi';
import { toast, ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import PageLayout from '../components/PageLayout';

const validationSchema = Yup.object().shape({
  title: Yup.string().required('Title is required').min(5, 'Title must be at least 5 characters'),

  description: Yup.string().required('Description is required').min(20, 'Description must be at least 20 characters'),

  budget: Yup.number().required('Budget is required'),
});

const PostGig = () => {
  const navigate = useNavigate();

  return (
    <PageLayout>
    <div className="min-h-screen bg-gradient-to-tr from-blue-400 via-purple-500 to-pink-500 flex items-center justify-center p-6">
      <div className="bg-white bg-opacity-90 backdrop-blur-md rounded-3xl shadow-xl max-w-md w-full p-10">

       
        <div className="flex flex-col items-center mb-8">
          <div className="py-2 text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-700 select-none">
            GigFlow
          </div>
          <p className="mt-2 text-gray-600 text-center">
            Post a new gig
          </p>
        </div>

        <Formik
          initialValues={{ title: '', description: '', budget: '' }}
          validationSchema={validationSchema}
          onSubmit={async (values, { setSubmitting, resetForm }) => {
            try {
          const res = await axios.post('http://localhost:8000/api/gigs', values, {
  withCredentials: true,
});

              if (res.status === 201 || res.status === 200) 
                {
                toast.success('Gig posted Successfully!');
                resetForm();
                navigate("/gig-list")
            
              }
            } catch (error) {
                
                toast.error("Failed to post gig")
              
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
            handleReset,
            isSubmitting,
          }) => (
            <form onSubmit={handleSubmit} className="space-y-6">

             
              <div className="relative">
                <HiClipboardList className="absolute left-3 top-3 text-gray-400" size={20} />
                <input
                  type="text"
                  name="title"
                  placeholder="Gig Title"
                  value={values.title}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={`pl-10 w-full py-3 rounded-lg border ${
                    errors.title && touched.title? 'border-red-500': 'border-gray-300'
                  }
                   focus:outline-none focus:ring-2 focus:ring-purple-600 transition`}
                />
                {errors.title && touched.title && (
                  <p className="text-red-600 text-sm mt-1">{errors.title}</p>
                )}
              </div>

              
              <div>
                <textarea
                  name="description"
                  rows="4"
                  placeholder="Describe the gig"
                  value={values.description}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={`w-full p-3 rounded-lg border ${
                    errors.description && touched.description? 'border-red-500': 'border-gray-300'
                  } focus:outline-none focus:ring-2 focus:ring-purple-600 transition`}
                />
                {errors.description && touched.description && (
                  <p className="text-red-600 text-sm mt-1">
                    {errors.description}
                  </p>
                )}
              </div>

           
              <div className="relative">
                <HiCurrencyDollar className="absolute left-3 top-3 text-gray-400" size={20} />
                <input
                  type="number"
                  name="budget"
                  placeholder="Budget"
                  value={values.budget}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={`pl-10 w-full py-3 rounded-lg border ${
                    errors.budget && touched.budget? 'border-red-500': 'border-gray-300'
                  } 
                  focus:outline-none focus:ring-2 focus:ring-purple-600 transition`}
                />
                {errors.budget && touched.budget && (
                  <p className="text-red-600 text-sm mt-1">{errors.budget}</p>
                )}
              </div>

    
              <div className="flex flex-col gap-4">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-purple-600 hover:bg-purple-700 active:bg-purple-800 text-white font-bold py-3 rounded-lg transition disabled:opacity-50"
                >
                  {isSubmitting ? 'Posting...' : 'Post Gig'}
                </button>

                <button
                  type="button"
                  onClick={handleReset}
                  className="w-full bg-gray-300 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-400 transition"
                >
                  Reset
                </button>
              </div>

            </form>
          )}
        </Formik>
      </div>
      <ToastContainer />
    </div>
    </PageLayout>
  );
};

export default PostGig;
