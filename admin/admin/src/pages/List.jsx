import React, { useEffect } from 'react'
import axios from 'axios';
import {backendUrl} from '../App'
import { useState } from 'react';

const List = () => {

  const[list,setList] = useState([]);

  const fetchList = async() => {
    try {
      const response = await axios.get(backendUrl + "/api/products/list");
      console.log(response.data);
    } catch (error) {
      
    }
  }
  useEffect(() => {
    fetchList();
  }, []);
  return (
    <div>
        
      
    </div>
  )
}

export default List
