import React from "react";

type Props = {
	title?: string;
	icon?: React.ReactNode;
	children: React.ReactNode;
	className?: string;
};

const GuideFrame = ({ title, icon, children, className }: Props) => {
	return (
		<div
			className={`guide-panel relative p-5 mb-8 overflow-hidden before:absolute before:inset-0 before:pointer-events-none ${className || ""}`}
		>
			{title && (
				<div className="flex items-center mb-4 space-x-3">
					{icon}
					<h2 className="text-lg font-mono neon">{title}</h2>
				</div>
			)}
			{children}
		</div>
	);
};

export default GuideFrame;
