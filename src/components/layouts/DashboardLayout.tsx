import { NavLink, Outlet } from "react-router-dom"
import { AiOutlineHome } from "react-icons/ai";
import { MdOutlineLibraryBooks } from "react-icons/md";
import { BsFillFilePostFill } from "react-icons/bs";

const DashboardLayout = () => {
    const active = "flex items-center space-x-2 text-gray-500 bg-gray-100 px-4 py-2 mt-4 rounded-md";
    const inActive = "flex items-center space-x-2 text-gray-500 mt-4 my-2 px-4"

    return (
        <div className="grid min-h-screen grid-cols-[260px_1fr]">
            <aside className="border-white border-l-2 border-bg-white">
                <div className="flex items-center space-x-3 border-b border-b-gray-100 px-5 py-3">
                    <div className="flex items-center justify-center font-bold font-lora text-[20px] rounded-sm bg-blue-400 text-white w-10 h-10">J</div>
                    <p className="text-gray-500">Administrator</p>
                </div>

                <nav className="mx-5 mt-5" role="tablist" aria-label="Nav list">
                    <NavLink to="/dashboard" end role="tabs" className={({ isActive}) => (isActive ? active : inActive)}>
                        <AiOutlineHome size={20} />
                        <p>Home</p>
                    </NavLink>

                    <NavLink to="appliedjobs" role="tabs" className={({ isActive}) => (isActive ? active : inActive)}>
                        <MdOutlineLibraryBooks size={20} />
                        <p>Applied Jobs</p>
                    </NavLink>

                    <NavLink to="postedjobs" className={({ isActive}) => (isActive ? active : inActive)}>
                        <BsFillFilePostFill size={20} />
                        <p>Posted Jobs</p>
                    </NavLink>
                </nav>
            </aside>

            <div className="bg-gray-100">
                <Outlet />
            </div>
        </div>
    )
}

export default DashboardLayout