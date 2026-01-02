import { CardElement, useElements, useStripe } from '@stripe/react-stripe-js';
import { useQuery } from '@tanstack/react-query';
import React, { useState } from 'react';
import { Navigate, useNavigate, useParams } from 'react-router';
import useAxiosSecure from '../../../hooks/useAxiosSecure';
import UseAuth from '../../../hooks/UseAuth';
import Swal from 'sweetalert2';

export default function PaymentForm() {
  const stripe = useStripe();
  const elements = useElements();
  const { parcelId } = useParams();
  const { user } = UseAuth();
  const axiosSecure = useAxiosSecure();
  const navigate = useNavigate();

  const [error, setError] = useState('');

  // Fetch parcel info
  const { isLoading, data: parcelInfo = {} } = useQuery({
    queryKey: ['parcels', parcelId],
    queryFn: async () => {
      const res = await axiosSecure.get(`/parcels/${parcelId}`);
      return res.data;
    },
  });

  if (isLoading) return <p>Loading parcel info...</p>;

  const amount = parcelInfo.cost || 0;
  const amountInCents = Math.round(amount * 100);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!stripe || !elements) return;

    const card = elements.getElement(CardElement);
    if (!card) return;

    try {
      // Step 1: Create PaymentIntent
      const res = await axiosSecure.post('/create-payment-intent', {
        amountInCents,
      });
      const clientSecret = res.data.clientSecret;

      // Step 2: Confirm card payment
      const result = await stripe.confirmCardPayment(clientSecret, {
        payment_method: {
          card,
          billing_details: {
            name: user.displayName,
            email: user.email,
          },
        },
      });

      if (result.error) {
        setError(result.error.message);
        return;
      }

      if (result.paymentIntent.status === 'succeeded') {
        console.log('Payment succeeded!', result.paymentIntent);
        const transactionId = result.paymentIntent.id;

        // Step 3: Record payment in backend
        const paymentData = {
          parcelId,
          email: user.email,
          amount,
          transactionId: transactionId,
          method: result.paymentIntent.payment_method_types[0],
        };

        const paymentRes = await axiosSecure.post('/payments', paymentData);

        if (paymentRes.data.paymentRecord?.insertedId) {
            await Swal.fire({
          icon: 'success',
          title: 'Payment Successful!',
          html: `Transaction ID: <strong>${transactionId}</strong>`,
          confirmButtonText: 'Go to My Parcels'
        });

        // Redirect after confirmation
        navigate('/dashboard/myParcels');
        }
      }
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div>
      <form
        onSubmit={handleSubmit}
        className="max-w-md mx-auto p-6 text-accent rounded-lg shadow"
      >
        <CardElement />
        <button
          type="submit"
          disabled={!stripe}
          className="btn btn-primary text-black w-full mt-4"
        >
          Pay {amount} Tk
        </button>
        {error && <p className="text-red-500 mt-2">{error}</p>}
      </form>
    </div>
  );
}
