// src/components/Navbar.jsx  (or wherever your Navbar lives)
import { Menu, School } from "lucide-react";
import React from "react";
import { Avatar, AvatarImage } from "@/components/ui/avatar";
import { Button } from "./ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Separator } from "@radix-ui/react-dropdown-menu";
import DarkMode from "@/pages/DarkMode";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetFooter,
} from "@/components/ui/sheet";
import { Link, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { useLogoutUserMutation } from "../../../client/features/api/authApi";
import { useTheme } from "@/context/ThemeContext"; // new

function Navbar() {
  const [logoutUser] = useLogoutUserMutation();
  const user = useSelector((store) => store.auth).auth.user;
  const navigate = useNavigate();
  const { theme } = useTheme();

  const logoutHandler = async () => {
    await logoutUser();
  };

  const outerClass = `h-20 pt-5 pb-5 fixed top-0 left-0 right-0 duration-300 z-10 ${
    theme === "dark"
      ? "bg-[#0A0A0A] border-b border-b-gray-800 text-white"
      : "bg-white border-b border-b-gray-500 text-black"
  }`;

  return (
    <div className={outerClass}>
      <div className="hidden md:flex max-w-7xl mx-auto justify-between items-center">
        <div className="flex items-center gap-2">
          <Link to="/" className="flex items-center gap-2">
            <School />
            <h2 className="font-extrabold text-2xl">E-Learning</h2>
          </Link>
        </div>

        <div>
          {user ? (
            <div className="flex items-center gap-4">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button className="p-0 bg-transparent border-none shadow-none hover:bg-transparent focus:ring-0 rounded-full">
                    <Avatar className="h-10 w-10">
                      <AvatarImage
                        src={user.photoURL || "https://github.com/shadcn.png"}
                        alt={user?.name || "avatar"}
                      />
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>

                <DropdownMenuContent
                  className={`w-56 ${
                    theme === "dark"
                      ? "bg-[#0A0A0A] text-white"
                      : "bg-white text-black"
                  }`}
                >
                  <DropdownMenuLabel>My Account</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>
                    <Link to="profile">Edit Profile</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Link to="my-learning">My Learning</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={logoutHandler}>
                    Log out
                  </DropdownMenuItem>
                  {user.role === "instructor" ? (
                    <DropdownMenuItem className="mt-2">
                      <Button
                        className="w-full bg-gradient-to-r from-violet-500 to-purple-700 text-white px-6 py-3 rounded-lg shadow-md hover:from-violet-600 hover:to-purple-800 transition-all duration-300"
                        onClick={() => navigate("/admin")}
                      >
                        Dashboard
                      </Button>
                    </DropdownMenuItem>
                  ) : null}
                </DropdownMenuContent>
              </DropdownMenu>

              <DarkMode />
            </div>
          ) : (
            <div className="flex gap-4">
              <Button
                onClick={() => navigate("/login")}
                className="bg-gradient-to-r from-blue-500 to-blue-700 text-white px-6 py-3 rounded-lg shadow-md hover:from-blue-600 hover:to-blue-800 transition-all duration-300"
              >
                Login
              </Button>

              <Button
                onClick={() => navigate("/login")}
                className="bg-gradient-to-r from-green-500 to-green-700 text-white px-6 py-3 rounded-lg shadow-md hover:from-green-600 hover:to-green-800 transition-all duration-300"
              >
                Signup
              </Button>
              <DarkMode />
            </div>
          )}
        </div>
      </div>

      {/* Mobile */}
      <div
        className={`flex md:hidden items-center px-4 h-full justify-end pb-10`}
      >
        <MobileNavbar />
      </div>
    </div>
  );
}

const MobileNavbar = () => {
  const { theme } = useTheme();
  return (
    <Sheet>
      <SheetTrigger>
        <Button className="rounded-full bg-gradient-to-r from-blue-500 to-purple-600 text-white hover:from-blue-600 hover:to-purple-700 transition-all duration-300 p-3 shadow-lg">
          <Menu size={24} />
        </Button>
      </SheetTrigger>

      <SheetContent
        className={`${
          theme === "dark" ? "bg-[#0A0A0A] text-white" : "bg-white text-black"
        }`}
      >
        <SheetHeader className="mt-2">
          <SheetTitle>My account</SheetTitle>
        </SheetHeader>
        <Separator />
        <nav className="flex flex-col space-y-4 px-5">
          <span>Edit profile</span>
          <span>My learning</span>
          <span>Log in</span>
        </nav>
        <SheetFooter>
          <Button className="w-full bg-gradient-to-r from-violet-500 to-purple-700 text-white px-6 py-3 rounded-lg shadow-md hover:from-violet-600 hover:to-purple-800 transition-all duration-300">
            Dashboard
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
};

export default Navbar;
