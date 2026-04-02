import React from "react";

import shield from "../../assets/RPG_Icons/shield.png";
import sword from "../../assets/RPG_Icons/sword.png";

function Stats() {
	return (
		<section>
			{/* image for heart icon */}
			{/* <img src={} alt="" /> */}
			<h1>heart: 10</h1>
			<div className='flex text-2xl'>
				<img src={sword} alt='Defense' />
				<span>10</span>
			</div>
			<div className='flex text-2xl'>
				<img src={shield} alt='Defense' />
				<span>10</span>
			</div>
		</section>
	);
}

export default Stats;
