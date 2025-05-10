import React, { useEffect } from 'react'

function QuestionList({formData}) {

  useEffect(()=>{
    // if you have the form data then call generate questions function
    if(formData){
        GenerateQuestionList();
    }
  },[formData])
  
  //it makes an API Call to AI Model
  const GenerateQuestionList = () => {

  }

  return (
    <div>
       QuestionList
    </div>
  )
}

export default QuestionList
