# Counter boxing trainer

Run **Play.cmd** on Windows with Node.js installed, or run `node serve.cjs` and open http://127.0.0.1:8766/. The game also works on a static HTTPS host.

Use A / S / G / K / L or the on-screen buttons. Select **Enable camera** before starting a round to use the bundled Teachable Machine model RnGIcnfKw. Allow webcam access, keep your shoulders and hips in view and return to Neutral between moves. Camera mode gives three seconds per cue and accepts a single Dodge, Guard, Left Punch or Right Punch. Hold each move for at least two confident frames. Camera reaction times include inference delay.

Frames are processed locally. The bundled model files are accessible to anyone who can access the repository. No training footage is included.

Run `node test.cjs` for scoring and simulated camera tests. Visit /check.html on the local server to run inference on a blank canvas. This checks loading only, not boxing accuracy.

## Runtime files

TensorFlow.js 1.3.1, Teachable Machine Pose 0.8.6 (patched to use local PoseNet weights), and Google's PoseNet MobileNetV1 0.75 stride 16 are bundled for offline use.
