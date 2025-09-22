import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@radix-ui/react-dropdown-menu";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useCreateCourseMutation } from "../../../../features/api/courseApi";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";

const CreateCourse = () => {

 const [createCourse, { data, isLoading, error, isSuccess, refetch }] =
   useCreateCourseMutation();

  const navigate = useNavigate();

  const [courseTitle, setCourseTitle] = useState("");
  const [category, setCategory] = useState("");

  const getSelectedCategory = (value) => {
    setCategory(value);
  }

  const createCourseHandler = async () => {
      const token = localStorage.getItem("token"); 

      if (!token) {
        toast.error("You are not authenticated. Please log in.");
        return;
      }
      await createCourse({ courseTitle, category });
  };


  useEffect(() => {
    if (isSuccess) {
      toast.success(data?.message || "Course created successfully");
      navigate("/admin/courses");
    }
  }, [isSuccess, data, error, navigate]);
 return (
   <div className=" text-white flex items-center justify-center p-10">
     <div className="bg-gray-900 rounded-2xl shadow-2xl p-12 w-full max-w-2xl transition-all duration-300 hover:scale-105">
       <div className="mb-10 text-center">
         <h1 className="text-5xl font-bold text-white">Create a New Course</h1>
         <p className="text-gray-400 mt-2">
           Add the basic course details below.
         </p>
       </div>
       <div className="space-y-8">
         <div>
           <Label className="block text-lg font-medium text-gray-300 mb-2">
             Course Title
           </Label>
           <Input
             value={courseTitle}
             onChange={(e) => setCourseTitle(e.target.value)}
             type="text"
             name="courseTitle"
             placeholder="Enter course title"
             className="w-full p-4 rounded-lg border border-gray-700 bg-gray-800 text-white placeholder-gray-500 focus:ring-2 focus:ring-purple-500 transition-all"
           />
         </div>

         <div>
           <Label className="block text-lg font-medium text-gray-300 mb-2">
             Category
           </Label>

           <Select onValueChange={getSelectedCategory}>
             <SelectTrigger className="w-[220px]">
               <SelectValue placeholder="Select a Technology" />
             </SelectTrigger>

             <SelectContent className="max-h-[200px] overflow-y-auto">
               <SelectGroup>
                 <SelectLabel>Technologies</SelectLabel>
                 <SelectItem value="ml">Machine Learning</SelectItem>
                 <SelectItem value="data-science">Data Science</SelectItem>
                 <SelectItem value="web-dev">Web Development</SelectItem>
                 <SelectItem value="node-js">Node.js</SelectItem>
                 <SelectItem value="next-js">Next.js</SelectItem>
                 <SelectItem value="react">React.js</SelectItem>
                 <SelectItem value="express">Express.js</SelectItem>
                 <SelectItem value="mongo-db">MongoDB</SelectItem>
                 <SelectItem value="docker">Docker</SelectItem>
                 <SelectItem value="kubernetes">Kubernetes</SelectItem>
                 <SelectItem value="python">Python</SelectItem>
                 <SelectItem value="java">Java</SelectItem>
                 <SelectItem value="typescript">TypeScript</SelectItem>
                 <SelectItem value="golang">Golang</SelectItem>
                 <SelectItem value="flutter">Flutter</SelectItem>
                 <SelectItem value="swift">Swift</SelectItem>
                 <SelectItem value="firebase">Firebase</SelectItem>
                 <SelectItem value="aws">AWS</SelectItem>
                 <SelectItem value="azure">Azure</SelectItem>
               </SelectGroup>
             </SelectContent>
           </Select>
         </div>
         <div className="flex justify-end items-center mt-8">
           <Button
             onClick={() => navigate("/admin/courses")}
             className="bg-gradient-to-r from-gray-700 to-gray-600 mx-4 text-white px-6 py-3 rounded-lg shadow-md transition-all hover:from-gray-600 hover:to-gray-500"
           >
             Back
           </Button>

           <Button
             disabled={isLoading}
             onClick={createCourseHandler}
             className="bg-gradient-to-r from-purple-900 to-cyan-700 text-white px-6 py-3 rounded-lg shadow-md transition-all hover:from-purple-500 hover:to-cyan-400"
           >
             {isLoading ? (
               <>
                 <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                 Please wait
               </>
             ) : (
               "Create"
             )}
           </Button>
         </div>
       </div>
     </div>
   </div>
 );
 
};

export default CreateCourse;
