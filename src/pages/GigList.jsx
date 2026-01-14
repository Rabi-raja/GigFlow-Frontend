import React, { useState, useEffect } from 'react';
import { Formik, Field } from 'formik';
import * as Yup from 'yup';
import axios from 'axios';
import { HiClipboardList} from 'react-icons/hi';
import { useNavigate } from 'react-router-dom';
import { HiCurrencyDollar } from 'react-icons/hi';
import { toast, ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import PageLayout from '../components/PageLayout';

const validationSchema = Yup.object().shape({
  search: Yup.string().min(3, 'Title must be at least 3 characters'),
});

const GigList = () => {

    const [gigs, setGigs] = useState([])
    const [loading, setLoading] = useState(false)
  const navigate = useNavigate();

  
  
    useEffect(() => {
        const getGigs = async(searchTerm = "")=>
        {
            try
            {
                setLoading(true)
const response = await axios.get("http://localhost:8000/api/gigs", {
    params: {search: searchTerm}
})
if (response.status === 200) {
      setGigs(response.data.data);  
      toast.success('Gigs fetched Successfully!');
    
        
            
            }
            }
            catch(error)
            {
toast.error("Failed to fetch gigs")
            }
            finally
            {
                setLoading(false)
            }
  
        }
      getGigs()
  }, [])
  
  
  

  return (
    <PageLayout>
    <div className="min-h-screen bg-gradient-to-tr from-blue-400 via-purple-500 to-pink-500 flex items-center justify-center p-6">
      <div className="bg-white bg-opacity-90 backdrop-blur-md rounded-3xl shadow-xl max-w-md w-full p-10">

       
        <div className="flex flex-col items-center mb-8">
          <div className="py-2 text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-700 select-none">
            Gigs
          </div>
         
        </div>

        <Formik
          initialValues={{ search: '' }}
          validationSchema={validationSchema}
          onSubmit={async (values, { setSubmitting, resetForm }) => {
            try {
              const res = await axios.get('http://localhost:8000/api/gigs',  { params: { search: values.search }},
            
              );

              if (res.status === 200)
                {
                    setGigs(res.data.data)
                toast.success('Gigs fetched Successfully!');
             
               
            
              }
            } catch (error) {
                
                toast.error("Failed to fetch gigs")
              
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
                <Field
                  type="text"
                  name="search"
                  placeholder="Search gigs by title"
                  value={values.search}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={`pl-10 w-full py-3 rounded-lg border ${
                    errors.search && touched.search? 'border-red-500': 'border-gray-300'
                  }
                   focus:outline-none focus:ring-2 focus:ring-purple-600 transition`}
                />
                {errors.search && touched.search && (
                  <p className="text-red-600 text-sm mt-1">{errors.search}</p>
                )}
              </div>

              
              
    
              <div className="flex flex-col gap-4">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-purple-600 hover:bg-purple-700 active:bg-purple-800 text-white font-bold py-3 rounded-lg transition disabled:opacity-50"
                >
                  Submit
                </button>

                
              </div>

            </form>
          )}
        </Formik>
        {loading? 
        ( 
        <p className="text-center text-gray-600">Loading gigs...</p>
    ): gigs.length === 0?
    (
 <p className="text-center text-gray-600">No gigs found.</p>
    ) :
    (
        <ul className='space-y-6'>
            {gigs?.map((items)=>
            (
                <li key={items._id} className=' p-5 border rounded-lg cursor-pointer hover:shadow-lg transition' 
                onClick={()=> navigate(`/gigs/${items._id}`)}>
<h2 className="text-xl font-bold mb-2">{items.title}</h2>
                  <p className="text-gray-700 mb-3 line-clamp-2">{items.description}</p>
                  <div className="flex items-center gap-4 text-gray-600">
                    <HiCurrencyDollar size={20} />
                    <span className="font-semibold">${items.budget}</span>
                    <span className="ml-auto px-3 py-1 rounded-full bg-green-200 text-green-800 text-sm font-semibold">
                      {items.status}
                    </span>
                  </div>
                </li>
            ))}
        </ul>
    )
        
}
      </div>
      <ToastContainer />
    </div>
    </PageLayout>
  );
};

export default GigList;
