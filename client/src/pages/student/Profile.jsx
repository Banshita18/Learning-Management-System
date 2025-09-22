import { Button } from '@/components/ui/button';
import { Avatar, AvatarImage } from '@radix-ui/react-avatar'
import React, { useEffect, useState } from 'react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from '@radix-ui/react-dropdown-menu';
import { Input } from '@/components/ui/input';
import { Loader2 } from 'lucide-react';
import Courses from './Courses';
import { useNavigate } from 'react-router-dom';
import { useLoadUserQuery, useUpdateUserMutation } from '../../../features/api/authApi';
import { useDispatch } from 'react-redux';
import { toast } from 'sonner';




function Profile() {
  const { data, isLoading, refetch } = useLoadUserQuery();
 const [
   updateUser,
   {
     data: updateUserData,
     isLoading: updateUserIsLoading,
     isError,
     error,
     isSuccess,
   },
  ] = useUpdateUserMutation();

  const [name, setName] = useState("");
   const [profilePhoto, setProfilePhoto] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const enrolledCourses = [];

  const navigate = useNavigate();
  const dispatch = useDispatch();
  
  console.log("Data:", data);
  //const user = data.user || {};

   useEffect(() => {
     refetch();
   }, []);
  
  const onChangeHandler = (e) => {
    const file = e.target.files?.[0];
    if (file) setProfilePhoto(file);
  };

  const updateUserHandler = async () => {
    const formData = new FormData();
    formData.append("name", name);
    formData.append("profilePhoto", profilePhoto);
    await updateUser(formData);
  };

   useEffect(() => {
     if (isSuccess) {
       refetch();
       toast.success(data.message || "Profile updated.");
     }
     if (isError) {
       toast.error(error.message || "Failed to update profile");
     }
   }, [error, updateUserData, isSuccess, isError]);

   if (isLoading) return <h1>Profile Loading...</h1>;

   const user = data && data.user;

   console.log(user);
  
  return (
    <div className="my-24 max-w-7xl mx-auto px-6 md:px-10 bg-white dark:bg-black shadow-lg rounded-2xl overflow-hidden">
      <h1 className="font-bold text-2xl text-center md:text-left my-6 mx-6">
        My Profile
      </h1>
      <div className="flex flex-col md:flex-row items-center md:items-start gap-8 p-10 ">
        <div className="flex flex-col items-center">
          <Avatar className="h-24 w-24 ">
            <AvatarImage
              //src="https://github.com/shadcn.png "
              src={user.photoURL || "https://github.com/shadcn.png "}
              className="rounded-full"
              alt="@shadcn"
            />
          </Avatar>
        </div>

        <div className="flex flex-col justify-center md:justify-start space-y-2 w-full">
          <div className="flex items-center gap-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
              Name :
            </h3>
            {/* <p className="text-gray-600 dark:text-gray-400">name</p> */}
            <p className="text-gray-600 dark:text-gray-400">{user.name}</p>
          </div>
          <div className="flex items-center gap-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
              Email :
            </h3>
            {/* <p className="text-gray-600 dark:text-gray-400">email</p> */}
            <p className="text-gray-600 dark:text-gray-400">{user.email}</p>
          </div>
          <div className="flex items-center gap-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mx-1">
              Role :
            </h3>
            {/* <p className="text-gray-600 dark:text-gray-400">role</p> */}
            <p className="text-gray-600 dark:text-gray-400">{user.role}</p>
          </div>
          <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild>
              <Button
                className={`bg-blue-600 hover:bg-blue-700 text-white px-5 my-3 py-2 rounded-md shadow-md transition-all w-fit`}
              >
                Edit Profile
              </Button>
            </DialogTrigger>
            {isOpen && (
              <div className="fixed inset-0 bg-black-50 bg-opacity-100 backdrop-blur-md z-40"></div>
            )}
            <DialogContent className="sm:max-w-[425px]">
              <DialogHeader>
                <DialogTitle>Edit profile</DialogTitle>
                <DialogDescription>
                  Make changes to your profile here. Click save when you're
                  done.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="name" className="text-right">
                    Name
                  </Label>
                  <Input
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="col-span-3"
                  />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="username" className="text-right">
                    New Profile
                  </Label>
                  <Input
                    id="profile"
                    onChange={onChangeHandler}
                    className="col-span-3"
                    type="file"
                    accept="images/*"
                  />
                </div>
              </div>
              <DialogFooter>
                <Button
                  disabled={updateUserIsLoading}
                  onClick={updateUserHandler}
                  className={`bg-blue-600 hover:bg-blue-700 text-white px-5 my-3 py-2 rounded-md shadow-md transition-all w-fit`}
                >
                  {updateUserIsLoading ? (
                    <Loader2 className="m-4 h-4 w-4 animate-spin">
                      Please wait
                    </Loader2>
                  ) : (
                    " Save changes"
                  )}
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>
      <div className="my-12 max-w-6xl mx-auto px-6 md:px-10 bg-white  dark:bg-gray-900 shadow-lg rounded-2xl overflow-hidden">
        <h2 className="text-3xl font-bold text-center md:text-left text-gray-900 dark:text-gray-100 my-8">
          Courses You Are Enrolled In
        </h2>

        {enrolledCourses.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-60">
            <p className="text-lg text-gray-600 dark:text-gray-400">
              You haven't enrolled in any course.
            </p>
            <Button
              className="mt-4 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-md shadow-md transition-all"
              onClick={() => navigate("/")}
            >
              Explore Courses
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-6">
            {user.enrolledCourses.map((course, index) => (
              <Courses course={course} key={course._id} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Profile;
