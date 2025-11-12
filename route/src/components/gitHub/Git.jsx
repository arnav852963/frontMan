import React, {useEffect, useState} from "react";
import {gitProfile} from "../../utility.js";
import {Link} from "react-router-dom";
import {useLoaderData} from "react-router-dom";
export default function Git(){


    const {login , name , avatar_url , html_url , location , bio} = gitProfile("arnav852963")


    return (

            <div className="text-centre m-4 bg-gray-500 text-white p-4 text-3xl" >
                <h1> {name}</h1>
                <h1> BIO: {bio}</h1>
                <h1> username:{login}</h1>
                <Link to={html_url}> click to view profile of {name}</Link>

                <img className="text-center" src={avatar_url} alt="Git Picture" width={300}/>

            </div>



    )




}