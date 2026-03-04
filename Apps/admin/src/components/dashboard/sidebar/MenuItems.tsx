import {
  IconLayoutDashboard,
  IconHanger,
  IconPencilPlus
} from "@tabler/icons-react";

import { uniqueId } from "lodash";
const AdminMenuItems = [
  {
    navlabel: true,
    subheader: "HOME",
  },

  {
    id: uniqueId(),
    title: "Dashboard",
    icon: IconLayoutDashboard,
    href: "/",
  },
  {
    navlabel: true,
    subheader: "Blogs",
  },
  {
    id: uniqueId(),
    title: "My blogs",
    icon: IconHanger,
    href: "/admin/blogs",
  },
  {
    id: uniqueId(),
    title: "Create blog",
    icon: IconPencilPlus,
    href: "/admin/createblog",
  },
  

];
const SuperadminMenuItems = [
  {
    navlabel: true,
    subheader: "HOME",
  },

  {
    id: uniqueId(),
    title: "Dashboard",
    icon: IconLayoutDashboard,
    href: "/",
  },
  {
    navlabel: true,
    subheader: "Upgrade",
  },
  {
    id: uniqueId(),
    title: "Role Promotion",
    icon: IconHanger,
    href: "/superadmin/rolepromotion",
  },
  {
    navlabel: true,
    subheader: "Blogs",
  },
  {
    id: uniqueId(),
    title: "Blog approval",
    icon: IconHanger,
    href: "/superadmin/blogs",
  },
  

];
export const getMenuItems = (role?: string) => {
  if (role === "ADMIN") {
    return AdminMenuItems;
  }
  return SuperadminMenuItems;
};


