"use client";
import React, { useEffect, useState } from "react";

const QUOTES = [
	"Time is an illusion. Lunchtime doubly so.",
	"Don't Panic.",
	"The ships hung in the sky in much the same way that bricks don't.",
	"Forty-two.",
	"A towel is about the most massively useful thing an interstellar hitchhiker can have."
];

export default function GuideQuote() {
	const [quote, setQuote] = useState(QUOTES[0]);

	useEffect(() => {
		const id = setInterval(() => {
			setQuote(QUOTES[Math.floor(Math.random() * QUOTES.length)]);
		}, 10000);
		return () => clearInterval(id);
	}, []);

	return (
		<div className="mt-6 text-sm font-mono opacity-80 italic">
			{quote}
		</div>
	);
}
