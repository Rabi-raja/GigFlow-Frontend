import React from 'react';
import { Formik, Field, Form, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import axios from 'axios';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import PageLayout from '../components/PageLayout';
import { useParams } from 'react-router-dom';

const BidForm = () => {
  const { gigId } = useParams();

  const validationSchema = Yup.object({
    message: Yup.string().min(10, 'Message must be at least 10 characters').required('Message is required'),
    price: Yup.number().required('Price is required'),
  });

  const handleSubmit = async (values, { setSubmitting, resetForm }) => {
    try {
      const response = await axios.post(
        'http://localhost:8000/api/bids',
        { gigId, message: values.message, price: values.price },
        { withCredentials: true }
      );
      if (response.status === 201) {
        toast.success('Bid submitted successfully!');
        resetForm();
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to submit bid');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <PageLayout>
      <div className="max-w-md mx-auto p-6 bg-white rounded shadow">
        <h2 className="text-xl font-bold mb-4">Place a Bid</h2>

        <Formik
          initialValues={{ message: '', price: '' }}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          {({ isSubmitting }) => (
            <Form className="space-y-4">
              <div>
                <label htmlFor="message" className="block font-semibold mb-1">Message</label>
                <Field
                  as="textarea"
                  id="message"
                  name="message"
                  rows="3"
                  className="w-full p-2 border rounded border-gray-300"
                />
                <ErrorMessage
                  name="message"
                  component="div"
                  className="text-red-600 text-sm mt-1"
                />
              </div>

              <div>
                <label htmlFor="price" className="block font-semibold mb-1">Bid Price</label>
                <Field
                  type="number"
                  id="price"
                  name="price"
                  className="w-full p-2 border rounded border-gray-300"
                  min="1"
                />
                <ErrorMessage
                  name="price"
                  component="div"
                  className="text-red-600 text-sm mt-1"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-purple-600 text-white py-2 rounded hover:bg-purple-700 disabled:opacity-50"
              >
                {isSubmitting ? 'Submitting...' : 'Submit Bid'}
              </button>
            </Form>
          )}
        </Formik>

        <ToastContainer />
      </div>
    </PageLayout>
  );
};

export default BidForm;
