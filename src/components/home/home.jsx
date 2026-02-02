import React from 'react'
import { RiSettingsLine } from "react-icons/ri";
import { VscKey } from "react-icons/vsc";
import { BsBox } from "react-icons/bs";
import { GrUserManager } from "react-icons/gr";
import { PiPhoneIncomingThin } from "react-icons/pi";
import { TbCircleDashedPercentage } from "react-icons/tb";
import { MdOutlineLiveHelp } from "react-icons/md";
import { TbLogout } from "react-icons/tb";
import { VscColorMode } from "react-icons/vsc";
import { Link } from 'react-router-dom';
export default function home() {
    const stats = [
{
title: "Total Customers",
value: "5,423",
change: "+16% this month",
changeColor: "text-green-500",
icon: (
<svg
className="w-6 h-6 text-green-500"
fill="none"
stroke="currentColor"
strokeWidth={2}
viewBox="0 0 24 24"
>
<path
strokeLinecap="round"
strokeLinejoin="round"
d="M17 20h5v-2a4 4 0 00-5-4M9 20H4v-2a4 4 0 015-4m8-4a4 4 0 11-8 0 4 4 0 018 0zM7 10a4 4 0 11-8 0 4 4 0 018 0z"
/>
</svg>
),
},
{
title: "Members",
value: "1,893",
change: "-1% this month",
changeColor: "text-red-500",
icon: (
<svg
className="w-6 h-6 text-green-500"
fill="none"
stroke="currentColor"
strokeWidth={2}
viewBox="0 0 24 24"
>
<path
strokeLinecap="round"
strokeLinejoin="round"
d="M5.121 17.804A13.937 13.937 0 0112 15c2.5 0 4.847.655 6.879 1.804M15 11a3 3 0 11-6 0 3 3 0 016 0z"
/>
</svg>
),
},
{
title: "Active Now",
value: "189",
avatars: [1, 2, 3, 4],
icon: (
<svg
className="w-6 h-6 text-green-500"
fill="none"
stroke="currentColor"
strokeWidth={2}
viewBox="0 0 24 24"
>
<path
strokeLinecap="round"
strokeLinejoin="round"
d="M9.75 17L8 21h8l-1.75-4M3 13h18M5 3h14a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2z"
/>
</svg>
),
},
];
const customers = [
{
name: "Jane Cooper",
company: "Microsoft",
phone: "(225) 555-0118",
email: "jane@microsoft.com",
country: "United States",
status: "Active",
},
{
name: "Floyd Miles",
company: "Yahoo",
phone: "(205) 555-0100",
email: "floyd@yahoo.com",
country: "Kiribati",
status: "Inactive",
},
{
name: "Ronald Richards",
company: "Adobe",
phone: "(302) 555-0107",
email: "ronald@adobe.com",
country: "Israel",
status: "Inactive",
},
{
name: "Marvin McKinney",
company: "Tesla",
phone: "(252) 555-0126",
email: "marvin@tesla.com",
country: "Iran",
status: "Active",
},
{
name: "Jerome Bell",
company: "Google",
phone: "(629) 555-0129",
email: "jerome@google.com",
country: "Réunion",
status: "Active",
},
{
name: "Kathryn Murphy",
company: "Microsoft",
phone: "(406) 555-0120",
email: "kathryn@microsoft.com",
country: "Curaçao",
status: "Active",
},
{
name: "Jacob Jones",
company: "Yahoo",
phone: "(208) 555-0112",
email: "jacob@yahoo.com",
country: "Brazil",
status: "Active",
},
{
name: "Kristin Watson",
company: "Facebook",
phone: "(704) 555-0127",
email: "kristin@facebook.com",
country: "Åland Islands",
status: "Inactive",
},
];
  return (
    <>
        <div className="bg-blue-100 h-screen flex">
<div className="bg-white pt-9 pl-7 w-76.5 h-screen">
<div className="flex gap-2 mb-16 items-center">
   <RiSettingsLine className='w-9.25 h-9.25' />
    <h1 className="text-[26px] font-semibold">Dashboard</h1>
    <p className="text-[10px] text-[#838383] font-medium">v.01</p>

</div>
<Link to={"/home"} className="flex gap-4 mb-10 cursor-pointer hover:translate-x-2 hover: transition transform duration-300">
    <VscKey className='w-6 h-6 text-gray-500' />
    <p className='text-gray-500 font-medium'>Dashboard</p>
</Link>
<Link to={"/product"} className="flex gap-4 mb-10 cursor-pointer hover:translate-x-2 hover: transition transform duration-300">
    <BsBox className='w-6 h-6 text-gray-500' />
    <p className='text-gray-500 font-medium'>Product</p>
</Link>
<Link to={"/Custome"} className="flex gap-4 mb-10 cursor-pointer hover:translate-x-2 hover: transition transform duration-300">
    <GrUserManager className='w-6 h-6 text-gray-500' />
    <p className='text-gray-500 font-medium'>Customers</p>
</Link>
<Link to={"/phone"} className="flex gap-4 mb-10 cursor-pointer hover:translate-x-2 hover: transition transform duration-300">
    <PiPhoneIncomingThin className='w-6 h-6 text-gray-500' />
    <p className='text-gray-500 font-medium'>Income</p>
</Link>
<Link to={"/temper"} className="flex gap-4 mb-10 cursor-pointer hover:translate-x-2 hover: transition transform duration-300">
    <TbCircleDashedPercentage className='w-6 h-6 text-gray-500' />
    <p className='text-gray-500 font-medium'>Promote</p>
</Link>
<Link to={"/help"} className="flex gap-4 cursor-pointer mb-20 p-2 hover:translate-x-2 hover: transition transform duration-300">
    <MdOutlineLiveHelp className='w-6 h-6 text-gray-500' />
    <p className='text-gray-500 font-medium'>Help</p>
</Link>
 
 <div className="flex gap-4 mb-4 cursor-pointer">
    <VscColorMode className='w-6 h-6 text-gray-500' />
    <p className='text-gray-500 font-medium'>Change Mod</p>
 </div>
  <div className="flex gap-4 mb-10 cursor-pointer">
    <TbLogout className='w-6 h-6 text-gray-500' />
    <Link to={"/"} className='text-gray-500 font-medium'>Log Out</Link>
 </div>
</div>
<div className="px-20 py-10">
    <div className="flex justify-between w-270 items-center">
        <h1 className="text-2xl font-bold text-gray-800">Hello Evano </h1>
        <div className="flex items-center bg-white rounded-full shadow-md px-4 py-2 w-64">
  <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-4.35-4.35M11 19a8 8 0 100-16 8 8 0 000 16z"></path>
  </svg>
  <input type="text" placeholder="Search" class="ml-2 outline-none w-full text-gray-700 bg-transparent" />
</div>
    </div>
<div className=" w-full mt-10 mx-auto">
<div className="bg-white rounded-2xl shadow-sm grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x">
{stats.map((item, idx) => (
<div key={idx} className="p-6 flex items-center gap-4">
<div className="w-12 h-12 flex items-center justify-center rounded-full bg-green-100">
{item.icon}
</div>


<div className="flex-1">
<p className="text-sm text-gray-400">{item.title}</p>
<h3 className="text-2xl font-semibold text-gray-900">{item.value}</h3>


{item.change && (
<p className={`text-sm ${item.changeColor}`}>{item.change}</p>
)}


{item.avatars && (
<div className="flex -space-x-2 mt-2">
{item.avatars.map((a) => (
<div
key={a}
className="w-7 h-7 rounded-full bg-gray-300 border-2 border-white"
/>
))}
</div>
)}
</div>
</div>
))}
</div>
</div>
<div className="mt-7 max-w-7xl mx-auto bg-white rounded-2xl shadow-sm p-6">
<div className="flex items-center gap-3">
<div className="relative">
<input
type="text"
placeholder="Search"
className="pl-9 pr-3 py-2 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
/>
<span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">🔍</span>
</div>


<button className="text-sm border px-3 py-2 rounded-lg">
Sort by: <span className="font-medium">Newest</span>
</button>
</div>
</div>
<div className="bg-gray-100  mt-2 overflow-x-auto h-65 overflow-y-auto">


<div className="overflow-x-auto px-10">
<table className="w-full text-sm">
<thead className="text-gray-400 border-b">
<tr>
<th className="text-left font-medium py-3">Customer Name</th>
<th className="text-left font-medium">Company</th>
<th className="text-left font-medium">Phone Number</th>
<th className="text-left font-medium">Email</th>
<th className="text-left font-medium">Country</th>
<th className="text-center font-medium">Status</th>
</tr>
</thead>
<tbody className="divide-y">
{customers.map((c, i) => (
<tr key={i} className="hover:bg-gray-50">
<td className="py-4 font-medium text-gray-900">{c.name}</td>
<td>{c.company}</td>
<td>{c.phone}</td>
<td>{c.email}</td>
<td>{c.country}</td>
<td className="text-center">
<span
className={`px-3 py-1 rounded-md text-xs font-medium border ${
c.status === "Active"
? "bg-green-100 text-green-600 border-green-400"
: "bg-red-100 text-red-600 border-red-400"
}`}
>
{c.status}
</span>
</td>
</tr>
))}
</tbody>
</table>
</div>
</div>
<div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mt-6 text-sm text-gray-400">
<p>Showing data 1 to 8 of 256K entries</p>
<div className="flex items-center gap-1">
<button className="px-2 py-1 border rounded">‹</button>
<button className="px-3 py-1 rounded bg-indigo-500 text-white">1</button>
<button className="px-3 py-1 border rounded">2</button>
<button className="px-3 py-1 border rounded">3</button>
<span className="px-2">…</span>
<button className="px-3 py-1 border rounded">40</button>
<button className="px-2 py-1 border rounded">›</button>
</div>
</div>
</div>
</div>
       
    </>

  )
}
