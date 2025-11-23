"use client";
import React from "react";

const QUOTES = [
	"Don't panic; plan, iterate, test—then deploy.",
	"Striving for solutions that are 'Mostly harmless' to codebase complexity.",
	"Remember the Answer is 42, but the requirements still need clarification.",
	"A well-documented repository is the developer's towel. Always keep it handy.",
	"Building scalable systems while deliberately not reinventing Marvin's melancholy AI.",
];

function dayOfYear(): number {
	const now = new Date();
	const start = new Date(now.getFullYear(), 0, 0);
	const diff = (now.getTime() - start.getTime());
	const oneDay = 1000 * 60 * 60 * 24;
	return Math.floor(diff / oneDay);
}

export default function GuideHint() {
	const index = dayOfYear() % QUOTES.length;
	const quote = QUOTES[index];
	return (
		<div className="subtle-quote mono-accent mt-4 text-[#3da8ff]">
			{"(" + quote + ")"}
		</div>
	);
}
