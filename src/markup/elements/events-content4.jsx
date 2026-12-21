import React from 'react';
import Header from '../layout/header/header1';
import ContactInfoCard from './contact-info-card';

const content = [
	{ date: '16', month: 'Augusti', title: 'Elevernas första dag' },
	{ date: '23', month: 'Oktober', title: 'Studiedag' },
	{ date: '1–5', month: 'November', title: 'Läslov' },
	{ date: '1–4', month: 'November', title: 'Lovskola' },
	{ date: '17', month: 'November', title: 'Studiedag och dag för utvecklingssamtal' },
	{ date: '17', month: 'December', title: 'Elevernas sista dag' },
	{ date: '12', month: 'Januari', title: 'Elevernas första dag' },
	{ date: '25', month: 'Februari', title: 'Lovdag' },
	{ date: '28', month: 'Februari', title: '28 februari till 3 mars – Sportlov' },
	{ date: '28', month: 'Februari', title: '28 februari till 2 mars – Lovskola åk 6–8' },
	{ date: '28', month: 'Februari', title: '28 februari till 3 mars – Lovskola åk 9' },
	{ date: '29', month: 'Mars', title: 'Studiedag och dag för utvecklingssamtal' },
	{ date: '14–21', month: 'April', title: 'Påsklov' },
	{ date: '18–21', month: 'April', title: 'Lovskola' },
	{ date: '1', month: 'Maj', title: 'Lovdag' },
	{ date: '25–26', month: 'Maj', title: 'Lovdagar' },
	{ date: '5–6', month: 'Juni', title: 'Lovdagar' },
	{ date: '16', month: 'Juni', title: 'Skolavslutning' },
	{ date: '19–22', month: 'Juni', title: 'Lovskola åk 6–8' },
	{ date: '19–30', month: 'Juni', title: 'Lovskola åk 9' },
];

export default function EventsContent4() {
	return (
		<>
			<Header />
			<div className="container mb-5">
				<div className="heading-bx left mt-5">
					<h2 className="title-head">Läsåret <span>2027/2028</span></h2>
				</div>
				{content.map(({ date, month, title }) => (
					<div className="flex" key={month + date + title}>
						<div className="flex-column">
							<div className="event-date">{date}</div>
							<div>{month}</div>
						</div>
						<div className="text">
							<h4>{title}</h4>
						</div>
					</div>
				))}
			</div>
			<ContactInfoCard />
		</>
	);
}
