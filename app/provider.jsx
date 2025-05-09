"use client"
import { supabase } from '@/services/supabaseClient'
import React, { useEffect } from 'react'

const Provider = ({ children }) => {

  useEffect(() => {
    console.log("CreateNewUser triggered"); 
    CreateNewUser();
  }, [])

  const CreateNewUser = () => {
    supabase.auth.getUser().then(async ({ data: { user } }) => {
      // Check if user already exists
      let { data: users, error } = await supabase
        .from('users') // lowercase 'users' as per your table
        .select('*')
        .eq('email', user?.email)

      console.log(users) // will log empty array [] if user not found

      // If not, create new user
      if (users?.length === 0) {
        const { data, error } = await supabase
          .from('users')
          .insert([
            {
              name: user?.user_metadata?.name,
              email: user?.email,
              picture: user?.user_metadata?.picture,
            }
          ])
        console.log("User Created ",data);
      }
    });
  }

  return (
    <div>
      {children}
    </div>
  )
}

export default Provider
