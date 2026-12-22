'use client'
import Search from "@/Components/search/Search";
// import Cities from "@/Components/cities/Cities";
import Link from "next/link";
// import { useState } from "react";
import { useAuthStore } from "@/store/useAuthStore";
import { usePathname } from "next/navigation";
import { HomeIcon, UsersRoundIcon, ArrowRightLeftIcon, LayoutDashboardIcon, LogInIcon } from "lucide-react";
export default function Navbar() {
  // const [city, setCity] = useState('')
  const userData = useAuthStore(state => state.user)
  const pathname = usePathname();
  const routes = [
    { name: 'خانه', path: '/', Icon: HomeIcon },
    { name: 'استادها', path: '/ostads', Icon: UsersRoundIcon },
    { name: 'مبادلات', path: '/products', Icon: ArrowRightLeftIcon },
    userData ?
      { name: 'پنل', path: '/panel', Icon: LayoutDashboardIcon } :
      { name: 'ورود/ثبت نام', path: '/login-register', Icon: LogInIcon }
  ]
  return (
    <nav className="bg-zinc-950 z-50 w-full sticky top-0 p-2 flex justify-center md:justify-between items-center shadow-sm rounded-b-xl">
      <ul className="hidden md:flex gap-5 mx-2">
        {routes.map((route, index) => {
          return <Link
            key={index}
            href={route.path}
            className={`${pathname === route.path ? 'bg-[#0056AA] hover:bg-blue-700 text-zinc-100' : ' text-[#0056AA] border-2 border-[#0056AA] hover:bg-blue-700 hover:text-zinc-100'} flex gap-1 font-light p-1 px-4 rounded-xl cursor-pointer transition-colors`}
          >
            <route.Icon/>
            {route.name}
          </Link>
        })}
      </ul>
      <div className="w-full max-w-96 flex justify-between gap-1 md:w-1/3 md:justify-end">
        <Search />
        {/* <div>
          <Cities setCity={setCity} isInNav={true} />
        </div> */}
      </div>
    </nav>
  );
}