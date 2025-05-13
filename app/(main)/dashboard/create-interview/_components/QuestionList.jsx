import React, { useEffect, useState } from 'react'
import { toast } from 'sonner';
import { Loader2Icon } from 'lucide-react';
import axios from 'axios';


function QuestionList({formData}) {
  
  const [loading,setLoading] = useState(true);
  useEffect(()=>{
    // if you have the form data then call generate questions function
    if(formData){
        GenerateQuestionList();
    }
  },[formData])
  
  //it makes an API Call to AI Model
  const GenerateQuestionList = async () => {
        setLoading(true);
        try{
          const result = await axios.post('/api/ai-model',{
          ...formData
        })
        console.log("API data:", result.data); // Check only the data
        setLoading(false);
        }
        catch(e){
          toast('server error and try again later');
          setLoading(false);
        }
  }

  return (
    <div>
      {loading && <div> 
        <Loader2Icon  className = 'animate-spin'/>
        <div className='p-5 bg-blue-50 rouneded-xl border border-gray-100 flex gap-5 items-center '>
          <h2>Generating Interview Questions</h2>
          <p>Our AI is crafting personalized questions bases on your job position</p>
        </div>
      </div> } 
    </div>
  )
}

export default QuestionList
