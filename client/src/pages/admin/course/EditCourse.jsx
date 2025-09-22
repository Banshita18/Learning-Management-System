import { Button } from '@/components/ui/button';
import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import CourseTab from './CourseTab';
import { useGetCourseQuery } from "../../../../features/api/courseApi";

const EditCourse = () => {
    const { data, error, isLoading, refetch } = useGetCourseQuery();
     useEffect(() => {
            refetch();
          }, [refetch]);
    return (
        <div className='flex-1'>
            <div className='flex items-center justify-between mb-5'>
                <h1 className='font-bold text-xl'>Add info regarding course</h1>
                <Link to="lecture">
                    <Button variant={"link"}>Go to lecture page</Button>
                </Link>
            </div>
               <CourseTab/>
        </div>
    );
}

export default EditCourse;
