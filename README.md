# Pulse Spacing
[Explore temporal summation](https://dhruvmx.github.io/pulse-spacing/)

Open index.html locally. Switch between Cluster pulses and Spread out, then vary the time constant. The 1 ms trace uses exact exponential decay between instantaneous jumps. Run `node test.js` to compare all 1,140 settings with a geometric-series prediction.

Educational simulation only. Normalized voltage, zero reset, no refractory time, illustrative constants. No recorded data. Model adapted from [Gerstner, Kistler, Naud and Paninski, Neuronal Dynamics, §1.3](https://neuronaldynamics.epfl.ch/online/Ch1.S3.html).

Created for NeuroQuest. OpenAI Codex generated the idea, implementation, tests and write-up and performed verification.

## Browser experiment

![Wide gaps](before.jpg)

![Clustered inputs](after.jpg)
