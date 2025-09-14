import { setUser } from '@/redux/authSlice';
import { USER_API_END_POINT } from '@/utils/constant';
import { Avatar, AvatarImage } from '@radix-ui/react-avatar'
import { Popover, PopoverContent, PopoverTrigger } from '@radix-ui/react-popover'
import axios from 'axios';
import { LogOut, User2 } from 'lucide-react'
import React from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
// import { Link } from 'react-router-dom'

function Navbar() {
  const { user } = useSelector(store => store.auth)
  const dispatch = useDispatch()
  const navigate = useNavigate()



  const LogoutHandler = async () => {
    try {
      const res = await axios.get(`${USER_API_END_POINT}/logout`, { withCredentials: true })
      if (res.data.success) {
        dispatch(setUser(null))
        navigate("/")
        toast.success(res.data.message)
      }
    } catch (error) {
      console.log(error);
      toast.error(error.response.data.message)

    }
  }

  return (
    <div className="bg-white">
      <div className="flex items-center justify-between mx-auto max-w-7xl h-16 px-4">

        <div>
          <h1 className="text-2xl font-bold">
            Job<span className="text-[#0D9488]">Portal</span>
          </h1>
        </div>

        <div className="flex items-center gap-12">
          <ul className="flex font-medium items-center gap-5">
            {
              user && user.role === 'recruiter' ? (
                <>
                  <li><Link to="/admin/companies">Companies</Link></li>
                  <li><Link to="/admin/jobs">Jobs</Link></li>
                </>
              ) :
                <>
                  <li><Link to="/">Home</Link></li>
                  <li><Link to="/jobs">Jobs</Link></li>
                  <li><Link to="/browse">Browser</Link></li>
                </>
            }

          </ul>

          {!user ? (
            <div className="flex items-center gap-2">
              <Link to="/login"> <button className="px-4 py-2 border rounded">Login</button></Link>
              <Link to="/signup">  <button className="px-4 py-2 bg-[#0D9488] text-white rounded">Signup</button></Link>

            </div>
          ) : (
            <Popover>
              <PopoverTrigger>
                <div className="flex items-center">
                  <Avatar className="w-12 h-12 rounded-full overflow-hidden border cursor-pointer">
                    <AvatarImage
                      src={user?.profile?.profilePhoto || "/default-avatar.png"}
                      alt="Profile"
                      className="w-full h-full object-cover"

                    />
                  </Avatar>
                </div>

              </PopoverTrigger>
              <PopoverContent className="w-80 bg-white shadow-lg p-4 rounded">
                <div className="flex items-center gap-4 mb-4">
                  <Avatar className="w-12 h-12 rounded-full overflow-hidden border">
                    <AvatarImage
                      src={user?.profile?.profilePhoto || "/default-avatar.png"}
                      alt="Profile"
                      className="w-full h-full object-cover"
                    />
                  </Avatar>
                  <div>
                    <h1 className="font-medium">{user?.fullname}</h1>
                    <p className="text-sm text-gray-500">{user?.profile?.bio}</p>
                  </div>
                </div>

                <div className="flex flex-col gap-2 text-gray-700">
                  {
                    user && user.role === 'student' && (
                      <div className="flex items-center gap-2 cursor-pointer">
                        <User2 />
                        <button className="text-sm"><Link to="/profile">View Profile</Link> </button>
                      </div>
                    )
                  }

                  <div className="flex items-center gap-2 cursor-pointer">
                    <LogOut />
                    <button onClick={LogoutHandler} className="text-sm">Logout</button>
                  </div>
                </div>
              </PopoverContent>
            </Popover>
          )}
        </div>
      </div>
    </div>
  );
}

export default Navbar;
