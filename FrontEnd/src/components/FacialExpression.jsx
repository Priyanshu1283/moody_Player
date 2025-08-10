import React, { useRef, useEffect, useState } from 'react';
import * as faceapi from 'face-api.js';
import axios from 'axios';
import SongUpload from './SongUpload';

const FaceExpression = ({setSongs}) => {
  const videoRef = useRef(null);
  const [expression, setExpression] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Load models
  const loadModels = async () => {
    const MODEL_URL = '/models';
    try {
      await faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL);
      await faceapi.nets.faceExpressionNet.loadFromUri(MODEL_URL);
    } catch (err) {
      setError('Error loading AI models');
      console.error(err);
    }
  };

  // Start webcam
  const startVideo = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: {} });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      setLoading(false);
    } catch (err) {
      setError('Error accessing webcam');
      setLoading(false);
      console.error(err);
    }
  };

  // Detect expressions
  const detect = async () => {
    if (!videoRef.current) return;
    const detections = await faceapi
      .detectAllFaces(videoRef.current, new faceapi.TinyFaceDetectorOptions())
      .withFaceExpressions();
    if (!detections || detections.length === 0) {
      setExpression('No Face Detected');
      console.log("No Face Detected");
      return;
    }
    const expr = detections[0].expressions;
    const sorted = Object.entries(expr).sort((a, b) => b[1] - a[1]);
    const topExpression = sorted[0][0];
    setExpression(topExpression);

    /* get  http:://localhost/3000/songs?mood=happy */
    axios.get(`http://localhost:3000/songs?mood=${topExpression}`)
  .then(response => {
    console.log(response.data);
    setSongs(response.data.songs)
  })
  .catch(err => {
    console.error(err);
  });

  };

  useEffect(() => {
    loadModels().then(startVideo);

    // Cleanup: Stop webcam on unmount
    return () => {
      if (videoRef.current && videoRef.current.srcObject) {
        const tracks = videoRef.current.srcObject.getTracks();
        tracks.forEach(track => track.stop());
      }
    };
  }, []);

 return (
  <div className="flex items-start justify-center gap-4 p-2">
    <div className="rounded-lg overflow-hidden border shadow-sm">
      <video
        className="aspect-video w-60 h-45 object-cover"
        ref={videoRef}
        autoPlay
        muted
        playsInline
      />
    </div>
    <div className="flex flex-col gap-3 min-w-[12rem] ">
      <div className="text-xl font-semibold ">
        Facial Expression Detection
      </div>
      <div className="text-lg text-white font-semibold">
        Expression: {expression || (loading ? 'Loading...' : 'Detecting...')}
      </div>
      <button
        onClick={detect}
        disabled={loading}
        className="mt-2 px-4 py-2 rounded bg-blue-600 text-white transition hover:bg-blue-500"
      > 
        Detect Mood
      </button>
      {error && <div className="text-red-500">{error}</div>}
    </div>
  </div>
);

};

export default FaceExpression;
