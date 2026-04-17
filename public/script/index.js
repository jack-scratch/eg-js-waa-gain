document.addEventListener("DOMContentLoaded", async function() {
	window.ctx = new window.AudioContext() || window.webkitAudioContext();

	const osc = ctx.createOscillator();

	osc.type = "sine";
	osc.frequency.setValueAtTime(440., ctx.currentTime);

	const gain = ctx.createGain();

	gain.gain.value = 3;

	osc.connect(gain);

	gain.connect(ctx.destination);

	document.addEventListener("mousedown", function() {
		if (window.ctx.state === "suspended") {
			osc.start();
		}
	});
});
