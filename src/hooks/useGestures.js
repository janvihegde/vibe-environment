import { useEffect, useRef } from 'react';
import { FilesetResolver, GestureRecognizer } from '@mediapipe/tasks-vision';

export const useGestures = (onGesture) => {
    const videoRef = useRef(null);
    const recognizerRef = useRef(null);

    useEffect(() => {
        const initRecognizer = async () => {
            const vision = await FilesetResolver.forVisionTasks(
                "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@latest/wasm"
            );
            recognizerRef.current = await GestureRecognizer.createFromOptions(vision, {
                baseOptions: {
                    modelAssetPath: "https://storage.googleapis.com/mediapipe-tasks/gesture_recognizer/gesture_recognizer.task",
                    delegate: "GPU"
                },
                runningMode: "VIDEO",
                numHands: 1
            });
            startDetection();
        };

        const startDetection = () => {
            if (navigator.mediaDevices.getUserMedia) {
                navigator.mediaDevices.getUserMedia({ video: true }).then((stream) => {
                    if (videoRef.current) {
                        videoRef.current.srcObject = stream;
                        videoRef.current.addEventListener("loadeddata", predict);
                    }
                });
            }
        };

        let lastVideoTime = -1;
        const predict = async () => {
            if (videoRef.current.currentTime !== lastVideoTime) {
                lastVideoTime = videoRef.current.currentTime;
                const results = recognizerRef.current.recognizeForVideo(videoRef.current, Date.now());

                if (results.gestures.length > 0) {
                    const gesture = results.gestures[0][0].categoryName;
                    // Map "Victory" (Peace sign) to RUN
                    if (gesture === "Victory") onGesture("RUN_CODE");
                    // Map "Pointing_Up" to EXPLAIN
                    if (gesture === "Pointing_Up") onGesture("EXPLAIN_CODE");
                }
            }
            requestAnimationFrame(predict);
        };

        initRecognizer();
    }, [onGesture]);

    return videoRef;
};