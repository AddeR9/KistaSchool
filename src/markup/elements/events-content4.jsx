import React from 'react';
import Header from '../layout/header/header1';
import ContactInfoCard from './contact-info-card';

export default function EventsContent4() {
	return (
		<>
			<Header />
			<div className="container mb-5">
				<div className="heading-bx left mt-5">
					<h2 className="title-head">Läsåret <span>2027/2028</span></h2>
				</div>
				<p>Läsårstiderna för 2027/2028 publiceras här när de är klara.</p>
			</div>
			<ContactInfoCard />
		</>
	);
}
