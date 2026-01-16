import React from 'react'

const Stats = () => {
  return (
    <div className='stats'>
        <h3>
            A few more facts about us in numbers
        </h3>
        <div className='stats-data'>
            <div className='play-time'>
                <h1>12,000+</h1>
                <p>Hours of play annually</p>
            </div>
            <div className='retention'>
                <h1>89%</h1>
                <p>Player Retention Rate</p>
            </div>
            <div className='active-member'>
                <h1>1,200+</h1>
                <p>Active Members</p>
            </div>
            <div className='tournament'>
                <h1>125+</h1>
                <p>
                    Annual Tournaments
                </p>
            </div>
        </div>
    </div>
  )
}

export default Stats