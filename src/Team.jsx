import React from 'react'
import teamData from './teamData'
import Member from './Member'

const Team = () => {
  return (
    <main>
        <h2>Our Team</h2>
        {teamData.map((member)=>
        <Member memberObj={member}/>
        )}
    </main>
  )
}

export default Team