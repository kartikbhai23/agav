import React, {useEffect, useState} from "react";
import Text from "./Text.js";

// The braille "dots" spinner from cli-spinners, inlined. The previous
// `ink-spinner` dependency imported `Text` from the npm `ink` package, which
// pulled a second copy of Ink — reconciler, yoga instance and all — into the
// bundle just to animate one character, and rendered that foreign `Text`
// through this fork's reconciler.
const FRAMES = ["⠋", "⠙", "⠹", "⠸", "⠼", "⠴", "⠦", "⠧", "⠇", "⠏"];
const INTERVAL = 80;

let sharedFrame = 0;
let sharedTimer: ReturnType<typeof setInterval> | null = null;
const listeners = new Set<(frame: number) => void>();

function subscribe(listener: (frame: number) => void): () => void {
	listeners.add(listener);
	if (!sharedTimer) {
		sharedTimer = setInterval(() => {
			sharedFrame = (sharedFrame + 1) % FRAMES.length;
			for (const fn of listeners) fn(sharedFrame);
		}, INTERVAL);
	}
	return () => {
		listeners.delete(listener);
		if (listeners.size === 0 && sharedTimer) {
			clearInterval(sharedTimer);
			sharedTimer = null;
		}
	};
}

/** An animated single-character spinner. Inherits color from its parent. */
export default function Spinner(): React.ReactNode {
	const [frame, setFrame] = useState(sharedFrame);

	useEffect(() => {
		setFrame(sharedFrame);
		return subscribe(setFrame);
	}, []);

	return React.createElement(Text, null, FRAMES[frame]);
}
