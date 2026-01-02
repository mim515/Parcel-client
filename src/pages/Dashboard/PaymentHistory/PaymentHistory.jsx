import React from 'react';
import UseAuth from '../../../hooks/UseAuth';
import { useQuery } from '@tanstack/react-query';
import useAxiosSecure from '../../../hooks/useAxiosSecure';

/* ================================
   UI helper: click-to-expand cell
   ================================ */
function ClickExpandCell({ children }) {
  const [open, setOpen] = React.useState(false);

  return (
    <div
      onClick={() => setOpen(!open)}
      title="Click to expand"
      className={`cursor-pointer transition-all duration-200 ${
        open
          ? "whitespace-normal break-words"
          : "whitespace-nowrap overflow-hidden text-ellipsis"
      }`}
    >
      {children}
    </div>
  );
}

export default function PaymentHistory() {
  const { user } = UseAuth();
  const axiosSecure = useAxiosSecure();

  const { isLoading, data: payments = [] } = useQuery({
    queryKey: ['payments', user?.email],
    queryFn: async () => {
      if (!user?.email) return [];
      const res = await axiosSecure.get(`/payments?email=${user.email}`);
      return res.data;
    },
    enabled: !!user?.email, // wait until user is loaded
  });

  if (isLoading) {
    return <p>Loading payment history...</p>;
  }

  return (
    <div className="p-10">
      <h2 className="text-lg md:text-3xl text-secondary mb-8 font-extrabold">
        Payment History
      </h2>

      <div className=" bg-white shadow">
        <table className="border-collapse border  border-gray-300 w-full table-fixed">
          <thead>
            <tr className="bg-primary text-secondary">
              <th className="border border-gray-300 px-4 py-6">#</th>
              <th className="border border-gray-300 px-4 py-4">Parcel ID</th>
              <th className="border border-gray-300 px-4 py-4">Amount (Tk)</th>
              <th className="border border-gray-300 px-4 py-4">Method</th>
              <th className="border border-gray-300 px-4 py-4">Transaction ID</th>
              <th className="border border-gray-300 px-4 py-4">Date</th>
              <th className="border border-gray-300 px-4 py-4">User Email</th>
            </tr>
          </thead>

          <tbody>
            {payments.length === 0 ? (
              <tr>
                <td colSpan="7" className="text-center py-4">
                  No payments found.
                </td>
              </tr>
            ) : (
              payments.map((payment, index) => (
                <tr key={payment._id} className="text-secondary align-top">
                  <td className="border border-gray-300 px-4 py-4">{index + 1}</td>

                  <td className="border border-gray-300 px-4 py-4">
                    <ClickExpandCell>{payment.parcelId}</ClickExpandCell>
                  </td>

                  <td className="border border-gray-300 px-4 py-4">{payment.amount}</td>

                  <td className="border border-gray-300 px-4 py-4">
                    <ClickExpandCell>
                      {Array.isArray(payment.method)
                        ? payment.method.join(', ')
                        : payment.method || 'N/A'}
                    </ClickExpandCell>
                  </td>

                  <td className="border border-gray-300 px-4 py-4">
                    <ClickExpandCell>{payment.transactionId}</ClickExpandCell>
                  </td>

                  <td className="border border-gray-300 px-4 py-4">
                    {new Date(payment.createdAt).toLocaleString()}
                  </td>

                  <td className="border border-gray-300 px-4 py-4">
                    <ClickExpandCell>{payment.email}</ClickExpandCell>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
