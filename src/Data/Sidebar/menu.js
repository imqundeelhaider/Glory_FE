import { BiSolidBank } from "react-icons/bi";
import {
  BsArrowDown,
  BsArrowUp,
  BsFillCreditCard2BackFill,
  BsFillQuestionSquareFill,
} from "react-icons/bs";
import { CiChat1 } from "react-icons/ci";
import { FaUser, FaUsers } from "react-icons/fa";
import { HiOutlineTableCells } from "react-icons/hi2";
import { MdOutlineDashboard } from "react-icons/md";
import { IoMdArrowDropdown, IoMdArrowDropup  } from "react-icons/io";
import {
  IoCall,
  IoChatboxEllipses,
  IoDocuments,
  IoEarth,
} from "react-icons/io5";
import { MdCardMembership, MdEmail, MdGraphicEq } from "react-icons/md";
import { HiChatBubbleBottomCenterText } from "react-icons/hi2";
import { SiGotomeeting } from "react-icons/si";

export const sidebarMenus = [
  {
    // title: "General",
    menus: [
      { icon: <MdOutlineDashboard />, name: "Dashboard", path: "/dashboard" },
      // { icon: <HiChatBubbleBottomCenterText />, name: "Users", path: "/crm" },
      // {
      //   icon: <BsFillCreditCard2BackFill />,
      //   name: "Payments",
      //   path: "/payments",
      // },
      { icon: <FaUser />, name: "Profile", path: "/profile" },
      { icon: <FaUser />, name: "Socials", path: "/socials" },
      { icon: <FaUser />, name: "Create Post", path: "/createpost" },
      // { icon: <BsFillQuestionSquareFill />, name: "FAQ's", path: "/faqs" },
      // { icon: <CiChat1 />, name: "Glory AI", path: "/glory-ai" },
    ],
  },
  {
    // title: "Application",
    menus: [
      // {
      //   icon: <IoDocuments />,
      //   name: "Slow Flip Deals",
      //   arrowDown: <IoMdArrowDropdown />,
      //   arrowUp: <IoMdArrowDropup  />,
      //   type : "sub",
      //   children: [
      //     {
      //       name: "Add",
      //       path: "/addDeals",
      //     },
      //   ],
      // },
      // { icon: <IoChatboxEllipses />, name: "Messages", path: "/messages" },
      // { icon: <MdEmail />, name: "Emails", path: "/emails" },
      // { icon: <FaUsers />, name: "Users", path: "/users" },
      // {
      //   icon: <MdCardMembership />,
      //   name: "Memberships",
      //   path: "/memberships",
      // },
      // {
      //   icon: <IoCall />,
      //   name: "Promotions",
      //   path: "/promotions",
      // },
      // { icon: <SiGotomeeting />, name: "Meet", path: "/meet" },
      // {
      //   icon: <BiSolidBank />,
      //   name: "Transactions",
      //   path: "/transactions",
      // },
      // { icon: <IoEarth />, name: "Websites", path: "/websites" },
    
    ],
  },
];
