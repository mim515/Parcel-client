import React from "react";
import { NavLink, Outlet, useNavigate } from "react-router";
import ProFastLogo from "../pages/shared/ProFastLogo/ProFastLogo";
import {
  FaHome,
  FaBox,
  FaMoneyCheckAlt,
  FaSearchLocation,
  FaUserEdit,
  FaUserClock,
  FaUserCheck,
  FaUserShield,
  FaUserPlus,
  FaCheckCircle,
  FaWallet,
  FaPlus,
  FaBell,
  FaTruck,
} from "react-icons/fa";
import useUserRole from "../hooks/useUserRole";
import UseAuth from "../hooks/UseAuth";
import { LayoutDashboard } from "lucide-react";

const navLinkClass = ({ isActive }) =>
  isActive ? "bg-primary text-black font-bold" : "text-white";

export default function DashboadLayout() {
  const { role, roleLoading } = useUserRole();
  const { user, logOut } = UseAuth();
  const navigate = useNavigate();

  const handleLogOut = () => {
    logOut()
      .then((result) => {
        console.log(result);

         navigate("/");
      })
      .catch((error) => console.log(error));
  };

  console.log(role);
  return (
    <div className="flex bg-white">
      <div className="drawer lg:drawer-open">
        <input id="my-drawer-3" type="checkbox" className="drawer-toggle" />
        <div className="drawer-content flex flex-col">
          {/* Navbar */}
          <div className="navbar bg-secondary w-full lg:hidden">
            <div className="flex-none ">
              <label
                htmlFor="my-drawer-3"
                aria-label="open sidebar"
                className="btn btn-square btn-ghost"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  className="inline-block h-6 w-6 stroke-current"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h16M4 18h16"
                  ></path>
                </svg>
              </label>
            </div>
            <div className="mx-2 flex-1 px-2 lg:hidden">Dashboard</div>
            <div className="hidden flex-none lg:hidden"></div>
          </div>
          {/* Page content here */}
          <Outlet></Outlet>
          {/* Page content here */}
        </div>
        <div className="drawer-side ">
          <label
            htmlFor="my-drawer-3"
            aria-label="close sidebar"
            className="drawer-overlay"
          ></label>
          <ul className="menu pl-7 pt-5 h-full bg-secondary w-70 p-4">
            <div className="mb-5">
              <ProFastLogo className="!text-white" />
            </div>

            <div className="relative">
              
              <h2 className="text-primary font-extrabold border-2 border-primary py-3  text-center text-lg rounded-lg mb-2">
                <LayoutDashboard className="w-6 h-6 ml-3 absolute" /> 
                Dashboard</h2>
            </div>

            {/* Home */}
            <li>
              <NavLink
                to="/dashboard"
                className={({ isActive }) =>
                  `${navLinkClass({
                    isActive,
                  })} flex items-center p-2 gap-2 mb-4 text-[16px]`
                }
              >
                <FaHome size={22} className="mr-3" /> Home
              </NavLink>
            </li>

            {/* My Parcels */}
            <li>
              <NavLink
                to="/dashboard/myParcels"
                className={({ isActive }) =>
                  `${navLinkClass({
                    isActive,
                  })} flex items-center p-2 gap-2 mb-4 text-[16px]`
                }
              >
                <FaBox size={22} className="mr-3" /> My Parcels
              </NavLink>
            </li>

            {/* Payment History */}
            <li>
              <NavLink
                to="/dashboard/paymentHistory"
                className={({ isActive }) =>
                  `${navLinkClass({
                    isActive,
                  })} flex items-center gap-2 mb-4 text-[16px]`
                }
              >
                <FaMoneyCheckAlt size={22} className="mr-3" /> Payment History
              </NavLink>
            </li>

            {/* Track a Package */}
            {/* <li>
            <NavLink
              to="/dashboard/track"
              className={({ isActive }) =>
                `${navLinkClass({
                  isActive,
                })} flex items-center gap-2 mb-4 text-[16px]`
              }
            >
              <FaSearchLocation size={22} className="mr-3" /> Track a Package
            </NavLink>
          </li> */}

            {/* Update Profile */}
            <li>
              <NavLink
                to="/dashboard/updateProfile"
                className={({ isActive }) =>
                  `${navLinkClass({
                    isActive,
                  })} flex items-center gap-2 mb-4 text-[16px]`
                }
              >
                <FaUserEdit size={22} className="mr-3" /> Update Profile
              </NavLink>
            </li>

            {/* Rider-only */}
            {!roleLoading && role === "rider" && (
              <>
                <li>
                  <NavLink
                    to="/dashboard/pendingDeliveries"
                    className={({ isActive }) =>
                      `${navLinkClass({
                        isActive,
                      })} flex items-center gap-2 mb-4 text-[16px]`
                    }
                  >
                    <FaBox size={22} className="mr-3" /> Pending Deliveries
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    to="/dashboard/completedDeliveries"
                    className={({ isActive }) =>
                      `${navLinkClass({
                        isActive,
                      })} flex items-center gap-2 mb-4 text-[16px]`
                    }
                  >
                    <FaCheckCircle size={22} className="mr-3" /> Completed
                    Deliveries
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    to="/dashboard/riderNotification"
                    className={({ isActive }) =>
                      `${navLinkClass({
                        isActive,
                      })} flex items-center gap-2 mb-4 text-[16px]`
                    }
                  >
                    <FaCheckCircle size={22} className="mr-3" /> Notifications
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    to="/dashboard/myEarnings"
                    className={({ isActive }) =>
                      `${navLinkClass({
                        isActive,
                      })} flex items-center gap-2 mb-4 text-[16px]`
                    }
                  >
                    <FaWallet size={22} className="mr-3" /> My Earnings
                  </NavLink>
                </li>
              </>
            )}

            {/* Admin-only */}
            {!roleLoading && role === "admin" && (
              <>
              <li>
                  <NavLink
                    to="/dashboard/allParcels"
                    className={({ isActive }) =>
                      `${navLinkClass({
                        isActive,
                      })} flex items-center gap-2 mb-4 text-[16px]`
                    }
                  >
                    <FaUserCheck size={22} className="mr-3" /> All Parcels
                  </NavLink>
                </li>
                {/* Active Riders */}
                <li>
                  <NavLink
                    to="/dashboard/activeRiders"
                    className={({ isActive }) =>
                      `${navLinkClass({
                        isActive,
                      })} flex items-center gap-2 mb-4 text-[16px]`
                    }
                  >
                    <FaUserCheck size={22} className="mr-3" /> Active Riders
                  </NavLink>
                </li>

                {/* Assign Rider */}
                <li>
                  <NavLink
                    to="/dashboard/assignRider"
                    className={({ isActive }) =>
                      `${navLinkClass({
                        isActive,
                      })} flex items-center gap-2 mb-4 text-[16px]`
                    }
                  >
                    <FaUserPlus size={22} className="mr-3" /> Assign Rider
                  </NavLink>
                </li>

                {/* Pending Riders */}
                <li>
                  <NavLink
                    to="/dashboard/pendingRiders"
                    className={({ isActive }) =>
                      `${navLinkClass({
                        isActive,
                      })} flex items-center gap-2 mb-4 text-[16px]`
                    }
                  >
                    <FaUserClock size={22} className="mr-3" /> Pending Riders
                  </NavLink>
                </li>

                {/* Inactive Riders */}
                <li>
                  <NavLink
                    to="/dashboard/inactiveRiders"
                    className={({ isActive }) =>
                      `${navLinkClass({
                        isActive,
                      })} flex items-center gap-2 mb-4 text-[16px]`
                    }
                  >
                    <FaUserClock size={22} className="mr-3" /> Inactive Riders
                  </NavLink>
                </li>

                <li>
                  <NavLink
                    to="/dashboard/approvePayment"
                    className={({ isActive }) =>
                      `${navLinkClass({
                        isActive,
                      })} flex items-center gap-2 mb-4 text-[16px]`
                    }
                  >
                    <FaUserClock size={22} className="mr-3" /> Approve Payment
                  </NavLink>
                </li>

                {/* Make Admin */}
                <li>
                  <NavLink
                    to="/dashboard/makeAdmin"
                    className={({ isActive }) =>
                      `${navLinkClass({
                        isActive,
                      })} flex items-center gap-2 mb-4 text-[16px]`
                    }
                  >
                    <FaUserShield size={22} className="mr-3" /> Make Admin
                  </NavLink>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
      <div>
        {/* right div */}
        <div className="w-75 menu sticky top-0   flex flex-col justify-between bg-white shadow-lg p-6 h-screen">
          {/* User Profile Card */}
          <div className="bg-primary rounded-md p-4 text-secondary mb-6">
            <div className="flex items-center gap-4 mb-4">
             <div className="relative">
               <img
                src={user?.photoURL || "/default-avatar.png"}
                alt="Profile"
                className="w-16 h-16 object-cover rounded-full border-4 border-green-200"
              />
              <div className="h-3 w-3 rounded-full absolute bottom-[4px] right-[2px] bg-green-700"></div>
             </div>
              <div>
                <h3 className="font-bold text-lg">{user?.displayName}</h3>
                <p className="text-sm opacity-90 capitalize">{role}</p>
              </div>
            </div>
            <p className="text-sm opacity-90"><span className="text-red-500 font-bold">Email:</span> {user?.email}</p>
          </div>
          <div>
            <button
              onClick={handleLogOut}
              className="btn btn-primary text-black w-full"
             
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
