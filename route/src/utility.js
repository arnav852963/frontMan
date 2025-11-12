import React, {useEffect, useState} from "react";
const gitProfile =  (name="")=>{
    const [data, setData] = useState({})

    useEffect(()=>{
         fetch(`https://api.github.com/users/arnav852963`)
            .then((data)=> data.json())
            .then((jsonData)=> setData(jsonData))
            .catch((e)=>console.log(e.message))
    })
    return data

}
export {gitProfile}