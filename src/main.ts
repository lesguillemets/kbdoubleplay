function init() {
	console.log("HI");
	for (const i of [0, 1]) {
		inputToVideo(i);
	}
	const v0 = document.getElementById(`video0`) as HTMLVideoElement;
	const v1 = document.getElementById(`video1`) as HTMLVideoElement;
	makeSync(v0, v1);
	makeSync(v1, v0);
}

function inputToVideo(n: number) {
	/// change the video source whenever video is chosen from the input element
	const inputElem = document.getElementById(
		`video-input-${n}`,
	) as HTMLInputElement;
	const videoElem = document.getElementById(`video${n}`) as HTMLVideoElement;
	inputElem.addEventListener("input", (_e) => {
		if (inputElem !== null && inputElem.files !== null) {
			// FIXME: we know it isn't null!
			const fl = inputElem.files;
			if (fl.length === 0) {
				console.log("Debug: no video is chosen");
				return;
			}
			const vf: File = fl[0]!; // TODO: we've checked the length!
			console.log(`setting ${vf} for ${n}`);
			videoElem.src = URL.createObjectURL(vf);
		}
	});
}

function makeSync(v0: HTMLVideoElement, v1: HTMLVideoElement) {
	v0.addEventListener("play", (_e) => {
		v1.currentTime = v0.currentTime;
		if (v1.paused) {
			// 片方で再生が始まったら，もう一方の時間を揃えてそちらも再生をはじめる
			v1.play();
		}
	});
	v0.addEventListener("pause", (_e) => {
		if (!v1.paused) {
			v1.pause();
		}
	});

	v0.addEventListener("timeupdate", (_e) => {
		if (v0.seeking) {
			// シークで残り時間が変わったら時間を揃える
			// TODO: seek のはじめと終わりでここを通すかどうかを決めたらいい
			v1.currentTime = v0.currentTime;
		}
	});
}

// interface AppState {
// 	isPlaying: boolean;
// 	isSeeking: boolean;
// }
window.addEventListener("load", init);
