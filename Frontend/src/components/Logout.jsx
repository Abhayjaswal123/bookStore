import React from 'react'
import { useAuth } from '../context/AuthProvider.jsx';
import { toast } from 'react-hot-toast';

const Logout = () => {
    const [authUser, setAuthUser]=useAuth();
    const handlelogout = () =>{
        try{
            setAuthUser({
                ...authUser,
                user:null
            })
            localStorage.removeItem('userInfo');
            toast.success("Logged out successfully");
            // document.getElementById("my_modal_3").close();
            // setTimeout(()=> {
            //    window.location.reload();
            // },3000);
             window.location.reload();
        }
        catch(error){
            toast.error("Error logging out");
        }
    }
  return (
    <div>
      <button className='px-3 py-2 bg-red-500 text-white rounded-md cursor-pointer'
      onClick={handlelogout}>Logout</button>
    </div>
  )
}

export default Logout
